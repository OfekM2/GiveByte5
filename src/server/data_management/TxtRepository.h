#pragma once
#include "IDataRepository.h"
#include "../core/User.h"
#include <string>
#include <unordered_map>
#include <set>

class TxtRepository : public IDataRepository {
private:
    // Path to the text file that serves as the data repository
    std::string filePath;

    // Helper function to check if the file is missing a newline at the end, which can cause issues when appending new data
    bool isFileMissingNewline() const;
public:
    // constructor - takes the file path as an argument
    TxtRepository (std::string path) : filePath(path) {}

    // load all data from the text file and return it as an unordered map with user IDs as keys and sets of product IDs as values
    std::unordered_map<std::string, std::set<std::string>> loadAllData() override;
    
    // save all data from an unordered map with user ID's as keys and User objects as the data to the text file, overwriting any existing data
    void saveAllData(const std::unordered_map<std::string, User>& data) override;

    // append new data for a specific user to the text file, adding the user ID and associated product IDs as a new line in the file without overwriting existing data
    void appendUserProducts(const std::string& userId, const std::set<std::string>& products) override;
};