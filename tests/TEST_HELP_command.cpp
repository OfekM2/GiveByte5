#include <gtest/gtest.h>
#include "../src/server/commands/help_command.h"
#include "../src/server/data_management/DataManager.h"
#include "../src/server/data_management/IDataRepository.h"
#include "../src/server/core/User.h"
#include <unordered_map>
#include <set>
#include <string>
#include <vector>

class MockDataRepository : public IDataRepository {
public:
    virtual ~MockDataRepository() = default;
    std::unordered_map<std::string, std::set<std::string>> loadAllData() override { return {}; }
    void saveAllData(const std::unordered_map<std::string, User>& data) override {}
    void appendUserProducts(const std::string& userId, const std::set<std::string>& products) override {}
};

class help_commandTest : public ::testing::Test {
protected:
    MockDataRepository mockRepo;
    DataManager dm;
    help_command* command;

public:
    help_commandTest() : mockRepo(), dm(&mockRepo), command(nullptr) {}

protected:
    void SetUp() override {
        command = new help_command(dm);
    }

    void TearDown() override {
        delete command;
    }
};

// Test 1: Valid execution of the help command (no arguments)
TEST_F(help_commandTest, ValidExecutionReturns100AndExactPayload) {
    std::vector<std::string> args = {}; // Valid input: empty arguments vector
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 100); 
    
    std::string expectedPayload = 
        "DELETE, arguments: [userid] [productid1] [productid2] ...\n"
        "GET, arguments: [userid] [productid]\n"
        "PATCH, arguments: [userid] [productid1] [productid2] ...\n"
        "POST, arguments: [userid] [productid1] [productid2] ...\n"
        "help\n";
        
    EXPECT_EQ(result.second, expectedPayload);
}

// Test 2: Help command invoked with invalid arguments returns 400
TEST_F(help_commandTest, InvalidArgumentsReturns400) {
    std::vector<std::string> args = {"extra_argument"}; // Invalid input
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 400); 
    EXPECT_EQ(result.second, ""); // Payload should be empty for error responses
}