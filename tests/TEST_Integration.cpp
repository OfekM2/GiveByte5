#include "gtest/gtest.h"
#include "../src/server/commands/CommandParser.h"
#include "../src/server/commands/CommandExecutor.h"
#include "../src/server/data_management/DataManager.h"
#include "../src/server/data_management/IDataRepository.h"
#include "../src/server/core/User.h"
#include <iostream>

using namespace std;

// Dummy repository to prevent actual disk I/O during tests
class DummyRepository : public IDataRepository {
public:
    void appendUserProducts(const string& userId, const set<string>& products) override {
        // Do nothing for tests
    }
    unordered_map<string, std::set<std::string>> loadAllData() override {
        // Return empty map for tests
        return {}; 
    }
    void saveAllData(const unordered_map<string, User>& data) override {
        // Do nothing for tests
    }
};

// Test 1: system safely handles invalid commands without crashing or updating memory
TEST(IntegrationTest, SystemSilentlyIgnoresInvalidCommands) {
    DummyRepository repo;
    DataManager dm(&repo);
    CommandExecutor executor(dm);
    CommandParser parser;

    // Execute an invalid command type
    ParsedCommand pc1 = parser.parse("foo 1 100");
    executor.execute(pc1);

    // Execute an invalid POST command (missing product IDs)
    ParsedCommand pc2 = parser.parse("POST 2");
    executor.execute(pc2);

    // Verify DataManager is still completely empty
    const auto& data = dm.getDataList();
    EXPECT_TRUE(data.empty());
}

// Test 2: valid POST command updates memory
TEST(IntegrationTest, ValidAddCommandUpdatesMemory) {
    DummyRepository repo;
    DataManager dm(&repo);
    CommandExecutor executor(dm);
    CommandParser parser;

    // Parse and execute a valid POST command
    ParsedCommand pc = parser.parse("POST 1 100 101");
    string result = executor.execute(pc);

    // Verify the return string matches the expected output from the executor
    EXPECT_EQ(result, "201 Created\n");

    // Verify data successfully reached the DataManager
    const auto& data = dm.getDataList();
    ASSERT_TRUE(data.find("1") != data.end());
    EXPECT_EQ(data.at("1").getWatchedProducts().size(), 2);
}

// Test 3: multiple valid commands (POST and PATCH) accumulate data correctly
TEST(IntegrationTest, MultipleAddCommandsAccumulateData) {
    DummyRepository repo;
    DataManager dm(&repo);
    CommandExecutor executor(dm);
    CommandParser parser;

    // Execute multiple consecutive commands
    executor.execute(parser.parse("POST 1 100"));
    executor.execute(parser.parse("PATCH 1 101")); // User 1 already exists, must use PATCH
    executor.execute(parser.parse("POST 2 200"));  // User 2 is new, must use POST

    const auto& data = dm.getDataList();
    
    // Verify we have 2 distinct users
    ASSERT_EQ(data.size(), 2);
    
    // Verify user 1 accumulated 2 products
    EXPECT_EQ(data.at("1").getWatchedProducts().size(), 2);
    
    // Verify user 2 has 1 product
    EXPECT_EQ(data.at("2").getWatchedProducts().size(), 1);
}

// Test 4: system recovers and processes valid commands after invalid ones
TEST(IntegrationTest, SystemContinuesAfterInvalidCommands) {
    DummyRepository repo;
    DataManager dm(&repo);
    CommandExecutor executor(dm);
    CommandParser parser;

    // 1. Invalid command type
    executor.execute(parser.parse("nonsense_command 1 100"));
    
    // 2. Valid command (should be processed)
    executor.execute(parser.parse("POST 1 100 101"));
    
    // 3. Invalid PATCH command - missing product IDs (should return 400 Bad Request)
    executor.execute(parser.parse("PATCH 1")); 

    const auto& data = dm.getDataList();
    
    // Verify only the valid command affected the memory
    ASSERT_EQ(data.size(), 1);
    EXPECT_EQ(data.at("1").getWatchedProducts().size(), 2);
}

// Test 5: Full system flow - add data and request a recommendation
TEST(IntegrationTest, FullFlowAddAndRecommendSuccess) {
    DummyRepository repo;
    DataManager dm(&repo);
    CommandExecutor executor(dm);
    CommandParser parser;

    // 1. Setup data mirroring the logic from the unit tests
    executor.execute(parser.parse("POST 1 100 101 102"));
    executor.execute(parser.parse("POST 2 103 101 102 104"));

    // 2. Execute the GET command
    string result = executor.execute(parser.parse("GET 1 103"));

    // 3. Verify the output contains 200 Ok and the expected recommendation ("104")
    EXPECT_NE(result.find("200 Ok"), string::npos);
    EXPECT_NE(result.find("104"), string::npos);
}

// Test 6: GET command with missing arguments returns 400 Bad Request
TEST(IntegrationTest, GetCommandReturns400OnInvalidArguments) {
    DummyRepository repo;
    DataManager dm(&repo);
    CommandExecutor executor(dm);
    CommandParser parser;

    executor.execute(parser.parse("POST 1 100 101"));

    // Execute invalid GET command (missing target product ID)
    string result = executor.execute(parser.parse("GET 1"));

    // Verify it returns 400 Bad Request
    EXPECT_EQ(result, "400 Bad Request\n");
}

// Test 7: GET command for non-existent user returns 404 Not Found
TEST(IntegrationTest, GetCommandReturns404ForNonExistentUser) {
    DummyRepository repo;
    DataManager dm(&repo);
    CommandExecutor executor(dm);
    CommandParser parser;

    executor.execute(parser.parse("POST 1 100 101"));

    // Execute GET for a user that does not exist ("999")
    string result = executor.execute(parser.parse("GET 999 100"));

    // Verify it returns 404 Not Found
    EXPECT_EQ(result, "404 Not Found\n");
}