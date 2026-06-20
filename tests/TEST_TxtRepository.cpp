#include <gtest/gtest.h>
#include "../src/server/data_management/TxtRepository.h"
#include <fstream>
#include <cstdio>

using namespace std;

// create a dummy CSV file for testing and delete it after the test is done
class TTest : public ::testing::Test {
protected:
    string testFilePath = "test_data.txt";

    // deletes the test file automatically after each test
    void TearDown() override {
        remove(testFilePath.c_str());
    }
};
/*
// Test: Saving and loading data should work correctly
TEST_F(TTest, SaveAndLoadDataSuccessfully) {
    // Setup
    TxtRepository repo(testFilePath);
    unordered_map<string, set<string>> originalData;
    originalData["1"] = {"1", "2"}; // User 1 watched 1, 2
    originalData["2"] = {"3"};      // User 2 watched 3

    // Save to TXT and then load it back into a new map
    repo.saveAllData(originalData);
    auto loadedData = repo.loadAllData();

    // Verify that the original data size matches the loaded data size
    ASSERT_EQ(loadedData.size(), 2);
    
    // *** User 1 Tests ***
    // 1. Check if User 1 exists in the loaded data
    ASSERT_TRUE(loadedData.find("1") != loadedData.end());
    
    // 2. Check if User 1 has the correct number of watched products
    EXPECT_EQ(loadedData["1"].size(), 2);
    
    // 3. Check if User 1 has watched products 1 and 2
    EXPECT_TRUE(loadedData["1"].find("1") != loadedData["1"].end());
    EXPECT_TRUE(loadedData["1"].find("2") != loadedData["1"].end());

    // *** User 2 Tests ***
    // 1. Check if User 2 exists in the loaded data
    ASSERT_TRUE(loadedData.find("2") != loadedData.end());
    
    // 2. Check if User 2 has the correct number of watched products
    EXPECT_EQ(loadedData["2"].size(), 1);

    // 3. Check if User 2 has watched product 3
    EXPECT_TRUE(loadedData["2"].find("3") != loadedData["2"].end());
}
*/

// Test: Loading from a file that doesn't exist should return an empty map
TEST_F(TTest, LoadFromNonExistentFileReturnsEmpty) {
    // Attempt to load data from a file that doesn't exist
    TxtRepository repo("does_not_exist.txt");
    auto loadedData = repo.loadAllData();
    
    // Verify that the loaded data is empty
    EXPECT_TRUE(loadedData.empty());
}