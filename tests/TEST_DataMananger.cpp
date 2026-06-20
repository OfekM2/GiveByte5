#include "gtest/gtest.h"
#include "../src/server/data_management/DataManager.h"
#include "../src/server/data_management/IDataRepository.h"
#include "../src/server/core/User.h"

using namespace std;

// Dummy repository with empty implementations to prevent actual disk I/O during tests
class DummyRepository : public IDataRepository {
public:
    void appendUserProducts(const string& userId, const set<string>& products) override {
        // Do nothing for tests
    }
    unordered_map<string, set<string>> loadAllData() override {
        // Return empty map for tests
        return {}; 
    }
    void saveAllData(const unordered_map<string, User>& data) override {
        // Do nothing for tests
    }
};

// Test 1: adding new user and products
TEST(DataManagerTest, AddNewUserAndProducts) {
    DummyRepository repo;
    DataManager dm(&repo);

    // Add new user with products
    dm.addNewData("1", {"101", "102"});

    const auto& data = dm.getDataList();
    
    // Verify user exists in the map
    ASSERT_TRUE(data.find("1") != data.end());
    
    // Verify products are stored correctly
    const auto& products = data.at("1").getWatchedProducts();
    EXPECT_EQ(products.size(), 2);
    EXPECT_TRUE(products.find("101") != products.end());
}

// Test 2: adding products to existing user without duplicates
TEST(DataManagerTest, AddProductsToExistingUserWithoutDuplicates) {
    DummyRepository repo;
    DataManager dm(&repo);

    // Add initial data
    dm.addNewData("1", {"101", "102"});
    
    // Add more data to the same user, with one duplicate ("102")
    dm.addNewData("1", {"102", "103"}); 

    const auto& data = dm.getDataList();
    const auto& products = data.at("1").getWatchedProducts();
    
    // Expected size is 3 ("101", "102", "103") due to set properties
    EXPECT_EQ(products.size(), 3);
}