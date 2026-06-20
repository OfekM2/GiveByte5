#pragma once 
#include <unordered_map>
#include "../core/User.h"
#include "IDataRepository.h"

class DataManager{
private:
    // pointer to the data repository for loading and saving user data
    IDataRepository* repository;

    // in-memory data structure to hold user data, mapping user IDs to User objects
    std::unordered_map<std::string, User> usersList;

public:
    // constructor - initialize the data manager with a pointer to the data repository
    DataManager(IDataRepository* repo) : repository(repo) {};
    
    // initialize the in-memory data structure and load the data from the repository
    void initData();
    
    // return a const reference to the in-memory data structure to avoid unnecessary copying
    const std::unordered_map<std::string, User>& getDataList() const;

    // add new data to the in-memory data structure and save it to the database file using the repository.
    // if the given user ID exists - add the given products to the corresponding user's watched list
    // if the given user ID does not exist - create a new user with the given ID and add the given products to the user's watched list
    void addNewData(const std::string& userId, const std::set<std::string>& products);

    // remove the given products from the user's watched list in the in-memory data structure and update the repository
    void removeUserWatchedProducts(const std::string& userId, const std::set<std::string>& products);
    
    // return true if the user exists in the in-memory data structure, false otherwise
    bool userExists(const std::string& userId) const;
};