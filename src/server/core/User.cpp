#include "User.h"

using namespace std;

User::User(string id) : userId(id) {}

// Getter for the User ID.
string User::getId() const {
    return userId;
}

// Adds a product to the user's watched list.
void User::addProduct(string productId) {
    watchedProducts.insert(productId);
}

bool User::hasWatched(string productId) const {
    return watchedProducts.find(productId) != watchedProducts.end();
}

// Getter for the set of watched products.
// This function returns a copy of the set of watched products.
const set<string>& User::getWatchedProducts() const {
    return watchedProducts;
}

// Removes a set of products from the user's watched list.
void User::removeProducts(const set<string>& products) {
    for (const string& productId : products) {
        watchedProducts.erase(productId);
    }
}