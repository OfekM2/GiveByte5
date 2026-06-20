#include <gtest/gtest.h>
#include "../src/server/commands/GET_command.h"
#include "../src/server/data_management/DataManager.h"
#include "../src/server/data_management/IDataRepository.h"
#include "../src/server/logic/RecommendAlgorithm.h"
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

class GET_commandTest : public ::testing::Test {
protected:
    MockDataRepository mockRepo;
    DataManager dm;
    GET_command* command;

public:
    // Initialize DataManager with the mock repository
    GET_commandTest() : mockRepo(), dm(&mockRepo), command(nullptr) {}

protected:
    void SetUp() override {
        command = new GET_command(dm);
    }

    void TearDown() override {
        delete command;
    }
};

// Test 1: Valid user and product, recommendations exist
TEST_F(GET_commandTest, ValidUserWithRecommendationsReturns200) {
    // Setup initial state directly in DataManager to force an algorithm match
    dm.addNewData("1", std::set<std::string>{"100", "200"});
    dm.addNewData("2", std::set<std::string>{"100", "200", "300"}); // User 2 similarity yields "300" as recommendation

    std::vector<std::string> args = {"1", "100"};
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 200);
    // Payload starts with '\n', contains data, and ends with '\n'
    EXPECT_EQ(result.second, "\n300\n"); 
}

// Test 2: Verify correct spacing when multiple recommendations exist
TEST_F(GET_commandTest, MultipleRecommendationsHaveCorrectSpacing) {
    // Setup initial state: User 2 is similar to User 1 and has two additional products
    dm.addNewData("1", std::set<std::string>{"100"});
    dm.addNewData("2", std::set<std::string>{"100", "200", "300"}); 

    std::vector<std::string> args = {"1", "100"};
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 200);
    // Payload must start with '\n', separate products with a single space, and end with '\n'
    EXPECT_EQ(result.second, "\n200 300\n"); 
}

// Test 3: Valid user and product, but no recommendations available
TEST_F(GET_commandTest, ValidUserNoRecommendationsReturns200) {
    // Setup isolated user with no similarities in the system
    dm.addNewData("1", std::set<std::string>{"100", "200"});

    std::vector<std::string> args = {"1", "100"};
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 200);
    // Payload contains exactly two newlines (prefix and suffix)
    EXPECT_EQ(result.second, "\n\n"); 
}

// Test 4: User ID does not exist in the system (Logical Error)
TEST_F(GET_commandTest, NonExistentUserReturns404) {
    // Empty DataManager guarantees user "999" will trigger validation failure
    std::vector<std::string> args = {"999", "100"};
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 404);
    // Payload must be empty; newline handling is deferred to CommandExecutor
    EXPECT_EQ(result.second, "");
}

// Test 5: Missing arguments in the input vector (Syntax Error)
TEST_F(GET_commandTest, MissingArgumentsReturns400) {
    std::vector<std::string> args = {"1"}; // Only one argument provided instead of two
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 400);
    // Payload must be empty; newline handling is deferred to CommandExecutor
    EXPECT_EQ(result.second, ""); 
}