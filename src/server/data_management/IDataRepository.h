#pragma once 
#include "../core/User.h"
#include <unordered_map>
#include <set>
#include <string>

// Interface for data storage
class IDataRepository {
public:
    virtual ~IDataRepository() = default;

    // load all data from the repository and return it as a map of user IDs to sets of product IDs
    virtual std::unordered_map<std::string, std::set<std::string>> loadAllData() = 0;

    // save all data to the repository, given a map of user IDs to User objects
    virtual void saveAllData(const std::unordered_map<std::string, User>& data) = 0;

    // append new products to the user's watched list in the repository, given the user ID and a set of product IDs
    virtual void appendUserProducts(const std::string& userId, const std::set<std::string>& products) = 0;
};