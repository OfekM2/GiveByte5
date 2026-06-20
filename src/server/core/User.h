#pragma once
#include <string>
#include <set>

class User {
private:
    // user ID
    std::string userId;

    // Set of product IDs that the user has watched
    std::set<std::string> watchedProducts; 

public:
    // constructor - initialize the user with an ID
    User(std::string id);
    
    // get the user ID
    std::string getId() const;

    // add a product to the user's watched products
    void addProduct(std::string productId);

    // remove the given products from the user's watched products
    void removeProducts(const std::set<std::string>& products);


    // check if the user has watched the given product
    bool hasWatched(std::string productId) const;

    // get the set of product IDs that the user has watched
    const std::set<std::string>& getWatchedProducts() const;
};