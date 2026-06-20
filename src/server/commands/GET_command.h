#pragma once
#include "ICommand.h"

class GET_command : public ICommand {
private:
    // check if the command is valid
    bool isValid(std::vector<std::string> args) override;
    
    // check if the command is logically valid
    bool isValidLogic(std::vector<std::string> args);

    // formats the recommendations into a string payload to be sent back to the client
    std::string formatPayload(const std::vector<std::string>& recommendations);

public:
    GET_command(DataManager& dm) : ICommand(dm) {}

    // executes the GET command with the given arguments and returns a pair of status code and response message
    std::pair<int, std::string> execute(std::vector<std::string> args) override;
};