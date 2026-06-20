#pragma once
#include "ICommand.h"

class DELETE_command : public ICommand {
public:
    DELETE_command(DataManager& dm) : ICommand(dm) {}
    
    // check if the command is valid
    bool isValid(std::vector<std::string> args) override;
    
    // check if the command is logically valid
    bool isLogicValid(std::vector<std::string> args);

public:
    // Executes the DELETE command with the given arguments and returns a pair of status code and an empty string for the response message
    std::pair<int, std::string> execute(std::vector<std::string> args) override;
};