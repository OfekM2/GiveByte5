#include <gtest/gtest.h>
#include "../src/server/logic/RecommendAlgorithm.h"
#include "../src/server/core/User.h"
#include <unordered_map>
#include <vector>
#include <string>

using namespace std;

class RecommendAlgorithmTest : public ::testing::Test {
protected:
    RecommendAlgorithm algo;
    std::unordered_map<std::string, User> users;

    void SetUp() override {
        // User 1: The user requesting recommendations
        User u1("1");
        u1.addProduct("100");
        u1.addProduct("101");
        u1.addProduct("102");
        
        // User 2: Watched target 103, Rank 2 relative to User 1 (shares 101, 102). Also watched 104.
        User u2("2");
        u2.addProduct("103");
        u2.addProduct("101");
        u2.addProduct("102");
        u2.addProduct("104");

        // User 3: Watched target 103, Rank 1 relative to User 1 (shares 101). Also watched 105.
        User u3("3");
        u3.addProduct("103");
        u3.addProduct("101");
        u3.addProduct("105");

        users.insert({"1", u1});
        users.insert({"2", u2});
        users.insert({"3", u3});    
    }
};

// --- Edge Cases ---

TEST_F(RecommendAlgorithmTest, UserDoesNotExist) {
    vector<string> result = algo.recommend(users, "999", "103");
    EXPECT_TRUE(result.empty()) << "Should return empty if the requesting user doesn't exist.";
}

TEST_F(RecommendAlgorithmTest, UserAlreadyWatchedTargetProduct) {
    vector<string> result = algo.recommend(users, "1", "101");
    
    EXPECT_FALSE(result.empty()) << "Should return recommendations even if the user already watched the target product.";
    
    for (const auto& prod : result) {
        EXPECT_NE(prod, "100") << "Should not recommend already watched products.";
        EXPECT_NE(prod, "101") << "Should not recommend the target product itself if already watched.";
        EXPECT_NE(prod, "102") << "Should not recommend already watched products.";
    }
}

TEST_F(RecommendAlgorithmTest, NoOtherUserWatchedTarget) {
    vector<string> result = algo.recommend(users, "1", "500");
    EXPECT_TRUE(result.empty()) << "Should return empty if no one else watched the target product.";
}

TEST_F(RecommendAlgorithmTest, TargetUserHasNoSharedHistory) {
    User u4("4");
    u4.addProduct("103"); // Watched target
    u4.addProduct("200"); // No shared history with User 1
    users.insert({"4", u4});

    // Run recommendation, User 4 shouldn't contribute because Rank is 0
    vector<string> result = algo.recommend(users, "1", "103");
    
    // We expect 104 and 105 from the setup, but nothing from u4
    for (const auto& prod : result) {
        EXPECT_NE(prod, "200");
    }
}

// --- Core Logic & Rules ---

TEST_F(RecommendAlgorithmTest, CorrectRankingAndSorting) {
    vector<string> result = algo.recommend(users, "1", "103");

    ASSERT_EQ(result.size(), 2);
    EXPECT_EQ(result[0], "104"); // Highest score (User 2 has rank 2)
    EXPECT_EQ(result[1], "105"); // Second score (User 3 has rank 1)
}

TEST_F(RecommendAlgorithmTest, TieBreakAsciiLexicographical) {
    users.clear(); // Clear default setup
    
    User u1("1");
    u1.addProduct("100");
    u1.addProduct("101");
    
    // User 2: Rank 2 (shares 100, 101)
    User u2("2");
    u2.addProduct("103"); // target
    u2.addProduct("100");
    u2.addProduct("101");
    u2.addProduct("B_Product"); 
    
    // User 3: Rank 2 (shares 100, 101)
    User u3("3");
    u3.addProduct("103"); // target
    u3.addProduct("100");
    u3.addProduct("101");
    u3.addProduct("A_Product"); 

    users.insert({"1", u1});
    users.insert({"2", u2});
    users.insert({"3", u3});

    vector<string> result = algo.recommend(users, "1", "103");

    ASSERT_GE(result.size(), 2);
    
    // Both products have a score of 2. 
    // They must be sorted lexicographically by ASCII: "A_Product" comes before "B_Product"
    EXPECT_EQ(result[0], "A_Product");
    EXPECT_EQ(result[1], "B_Product");
}

TEST_F(RecommendAlgorithmTest, DoNotRecommendWatchedProducts) {
    User u5("5");
    u5.addProduct("103");
    u5.addProduct("101");
    u5.addProduct("100"); // User 1 already watched this
    users.insert({"5", u5}); 

    vector<string> result = algo.recommend(users, "1", "103");
    
    for (const auto& prod : result) {
        EXPECT_NE(prod, "100") << "Products already in the user's history should be filtered out.";
    }
}