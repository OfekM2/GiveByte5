#include "DataManager.h"
#include "../core/User.h"

using namespace std;

void DataManager::initData() {
    // Load data from the repository and populate the in-memory data structure
    auto data = repository->loadAllData();
    for (const auto& entry : data) {
        User user(entry.first);
        for (const auto& productId : entry.second) {
            user.addProduct(productId);
        }
        usersList.insert({user.getId(), user});
    }
}

// Refactored - returns a const reference to the internal data structure to avoid unnecessary copying
const unordered_map<string, User>& DataManager::getDataList() const {
    return usersList;
}

// return true if the user exists in the in-memory data structure, false otherwise
bool DataManager::userExists(const string& userId) const {
    return usersList.find(userId) != usersList.end();
}

void DataManager::addNewData(const string& userId, const set<std::string>& products) {
    // Check if the user already exists in our memory list
    if (usersList.find(userId) == usersList.end()) {
        // If not, create a new User object and insert it into the map
        User newUser(userId);
        usersList.insert({userId, newUser});
    }

    // Add each product from the input set to the user's watched list
    set<string> productsToAdd; // Create a copy to avoid modifying the original set
    for (const string& productId : products) {
        if(!usersList.at(userId).hasWatched(productId)) {
            productsToAdd.insert(productId);
        }
        usersList.at(userId).addProduct(productId);
    }

    // Save the new data to the database file using the repository
    if(!productsToAdd.empty()) {
       if (repository != nullptr) {
        repository->appendUserProducts(userId, productsToAdd);
    }
    }
    
}

// remove a set of products from the user's watched list in the in-memory data structure 
// and update the database file using the repository
void DataManager::removeUserWatchedProducts(const string& userId, const set<string>& products) {
    auto userIt = usersList.find(userId);
    userIt->second.removeProducts(products); // Remove the products from the user's watched list in memory
    repository->saveAllData(usersList); // Save the updated data to the database file using the repository
}