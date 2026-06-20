#pragma once
#include "ICommand.h"
#include "../data_management/DataManager.h"
#include <vector>
#include <string>
#include <utility>

class help_command : public ICommand {
private: 
    // check if the command is valid
    bool isValid(std::vector<std::string> args) override;

public:
    help_command(DataManager& dm) : ICommand(dm) {}
    
    // Executes the HELP command and returns a pair of status code and help message   
    std::pair<int, std::string> execute(std::vector<std::string> args) override;
};