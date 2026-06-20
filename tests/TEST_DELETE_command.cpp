#include <gtest/gtest.h>
#include "../src/server/commands/DELETE_command.h"
#include "../src/server/data_management/DataManager.h"
#include "../src/server/data_management/IDataRepository.h"
#include "../src/server/core/User.h"
#include <unordered_map>
#include <set>
#include <string>
#include <vector>

// Mock repository to isolate file I/O operations
class MockDataRepository : public IDataRepository {
public:
    virtual ~MockDataRepository() = default;
    
    std::unordered_map<std::string, std::set<std::string>> loadAllData() override { return {}; }
    void saveAllData(const std::unordered_map<std::string, User>& data) override {}
    void appendUserProducts(const std::string& userId, const std::set<std::string>& products) override {}
};

class DELETE_commandTest : public ::testing::Test {
protected:
    MockDataRepository mockRepo;
    DataManager dm;
    DELETE_command* command;

public:
    // Initialize DataManager with the mock repository
    DELETE_commandTest() : mockRepo(), dm(&mockRepo), command(nullptr) {}

protected:
    void SetUp() override {
        command = new DELETE_command(dm);
    }

    void TearDown() override {
        delete command;
    }
};

// Test 1: Valid single product deletion
TEST_F(DELETE_commandTest, ValidSingleDeletionReturns204) {
    dm.addNewData("1", std::set<std::string>{"100", "200"});
    std::vector<std::string> args = {"1", "100"};
    
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 204);
    EXPECT_EQ(result.second, "");
    
    // Verify internal state
    const User& user = dm.getDataList().at("1");
    EXPECT_FALSE(user.hasWatched("100"));
    EXPECT_TRUE(user.hasWatched("200"));
}

// Test 2: Valid multiple products deletion
TEST_F(DELETE_commandTest, ValidMultipleDeletionReturns204) {
    dm.addNewData("1", std::set<std::string>{"100", "200", "300"});
    std::vector<std::string> args = {"1", "100", "200"};
    
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 204);
    EXPECT_EQ(result.second, "");
    
    // Verify internal state
    const User& user = dm.getDataList().at("1");
    EXPECT_FALSE(user.hasWatched("100"));
    EXPECT_FALSE(user.hasWatched("200"));
    EXPECT_TRUE(user.hasWatched("300"));
}

// Test 3: User ID does not exist in the system
TEST_F(DELETE_commandTest, NonExistentUserReturns404) {
    dm.addNewData("1", std::set<std::string>{"100"});
    std::vector<std::string> args = {"999", "100"};
    
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 404);
    EXPECT_EQ(result.second, "");
}

// Test 4: Missing product arguments (Syntax Error)
TEST_F(DELETE_commandTest, MissingArgumentsReturns400) {
    // Only user ID provided, lacking product IDs
    std::vector<std::string> args = {"1"}; 
    
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 400);
    EXPECT_EQ(result.second, "");
}

// Test 5: Verify deletion is isolated to target user
TEST_F(DELETE_commandTest, DeletionIsolatedToTargetUser) {
    dm.addNewData("1", std::set<std::string>{"100"});
    dm.addNewData("2", std::set<std::string>{"100", "200"});
    
    std::vector<std::string> args = {"1", "100"};
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 204);
    EXPECT_FALSE(dm.getDataList().at("1").hasWatched("100"));
    EXPECT_TRUE(dm.getDataList().at("2").hasWatched("100"));
}

// Test 6: Existing user but product not found
TEST_F(DELETE_commandTest, ExistingUserNonExistentProductReturns404) {
    dm.addNewData("1", std::set<std::string>{"100", "200"});
    
    // "300" does not exist in user "1" watched list
    std::vector<std::string> args = {"1", "300"}; 
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 404);
    EXPECT_EQ(result.second, "");
    
    // Verify internal state remains completely unmodified
    const User& user = dm.getDataList().at("1");
    EXPECT_TRUE(user.hasWatched("100"));
    EXPECT_TRUE(user.hasWatched("200"));
}