#include <gtest/gtest.h>
#include "../src/server/core/Product.h"

TEST(ProductTest, ConstructorStoresName) {
    Product p("Wireless Keyboard");
    EXPECT_EQ(p.getId(), "Wireless Keyboard");
}