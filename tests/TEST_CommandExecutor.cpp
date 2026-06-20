#include <gtest/gtest.h>
#include <memory>
#include <string>
#include <vector>
#include "../src/server/core/User.h"
#include "../src/server/commands/CommandExecutor.h"
#include "../src/server/commands/ICommand.h"
#include "../src/server/commands/CommandParser.h"
#include "../src/server/data_management/DataManager.h"
#include "../src/server/data_management/IDataRepository.h"

// Dummy IDataRepository implementation for testing
class MockDataRepository : public IDataRepository {
public:
    virtual ~MockDataRepository() = default;
    std::unordered_map<std::string, std::set<std::string>> loadAllData() override {
        // Return empty data for testing
        return {};
    }
    void saveAllData(const std::unordered_map<std::string, User>& data) override {
        // No-op for testing
    }
    void appendUserProducts(const std::string& userId, const std::set<std::string>& products) override {
        // No-op for testing
    }
};


// Mock Command Class for isolated testing
class MockCommand : public ICommand {
private:
    int statusCode;
    std::string mockOutput;
protected:
    bool isValid(std::vector<std::string> args) override {
        return true; 
    }

public:
    MockCommand(DataManager& dm, int code, const std::string& output = "") 
        : ICommand(dm), statusCode(code), mockOutput(output) {}

    std::pair<int, std::string> execute(std::vector<std::string> args) override {
        // Ignores arguments, simply returns the predefined state for testing
        return {statusCode, mockOutput};
    }
};

class CommandExecutorTest : public ::testing::Test {
protected:
    DataManager dummyDm;
    CommandExecutor executor;

    CommandExecutorTest() : dummyDm(new MockDataRepository()), executor(dummyDm) {}

    void SetUp() override {
        // Inject Mock commands into the executor.
        // This requires the registerCommand method in your CommandExecutor class.
        executor.registerCommand("POST", std::make_unique<MockCommand>(dummyDm, 201));
        executor.registerCommand("PATCH", std::make_unique<MockCommand>(dummyDm, 204));
        executor.registerCommand("GET", std::make_unique<MockCommand>(dummyDm, 200, "\n10 20 30\n"));
        executor.registerCommand("DELETE", std::make_unique<MockCommand>(dummyDm, 404)); // Simulating failed delete
        executor.registerCommand("BAD_LOGIC", std::make_unique<MockCommand>(dummyDm, 400));
    }
};

// Test: Unknown command returns 400 Bad Request
TEST_F(CommandExecutorTest, UnknownCommandReturns400) {
    ParsedCommand cmd{"UNKNOWN_CMD", {}};
    std::string result = executor.execute(cmd);
    EXPECT_EQ(result, "400 Bad Request\n");
}

// Test: Case insensitivity (e.g., "pOsT" should route to "POST")
TEST_F(CommandExecutorTest, CommandRoutingIsCaseInsensitive) {
    ParsedCommand cmd{"pOsT", {"User1"}};
    std::string result = executor.execute(cmd);
    EXPECT_EQ(result, "201 Created\n");
}

// Test: 201 Created exact formatting
TEST_F(CommandExecutorTest, Formats201CreatedCorrectly) {
    ParsedCommand cmd{"POST", {"User1"}};
    std::string result = executor.execute(cmd);
    EXPECT_EQ(result, "201 Created\n");
}

// Test: 204 No Content exact formatting
TEST_F(CommandExecutorTest, Formats204NoContentCorrectly) {
    ParsedCommand cmd{"PATCH", {"User1", "Prod1"}};
    std::string result = executor.execute(cmd);
    EXPECT_EQ(result, "204 No Content\n");
}

// Test: 404 Not Found exact formatting
TEST_F(CommandExecutorTest, Formats404NotFoundCorrectly) {
    ParsedCommand cmd{"DELETE", {"NonExistentUser"}};
    std::string result = executor.execute(cmd);
    EXPECT_EQ(result, "404 Not Found\n");
}

// Test: 400 Bad Request exact formatting (from a known command returning 400)
TEST_F(CommandExecutorTest, Formats400BadRequestCorrectly) {
    ParsedCommand cmd{"BAD_LOGIC", {}};
    std::string result = executor.execute(cmd);
    EXPECT_EQ(result, "400 Bad Request\n");
}

// Test: 200 Ok formatting 
TEST_F(CommandExecutorTest, Formats200OkWithPayloadCorrectly) {
    ParsedCommand cmd{"GET", {"User1"}};
    std::string result = executor.execute(cmd);
    
    // According to instructions: "200 Ok" followed by two newlines, then the data.
    std::string expected = "200 Ok\n\n10 20 30\n";
    EXPECT_EQ(result, expected);
}