#pragma once
#include <vector>
#include "../data_management/DataManager.h"

class ICommand {
protected:
    DataManager& dataManager;

    // check if the command is valid
    virtual bool isValid(std::vector<std::string> args) = 0;
public: 
    ICommand(DataManager& dm) : dataManager(dm) {}
    
    virtual ~ICommand() = default;

    // executes the command and returns a pair of status number and string payload
    virtual std::pair<int, std::string> execute(std::vector<std::string>) = 0;
};