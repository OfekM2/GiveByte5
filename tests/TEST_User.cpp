#include <gtest/gtest.h>
#include "../src/server/core/User.h"

// Test if the constructor correctly sets the ID
TEST(UserTest, ConstructorStoresId) {
    User u("user123");
    EXPECT_EQ(u.getId(), "user123");
}

// Test if addProduct and hasWatched work together
TEST(UserTest, AddProductWorks) {
    User u("user1");
    u.addProduct("prod100");
    // This should be true, but it will fail if our logic is empty
    EXPECT_TRUE(u.hasWatched("prod100"));
}