#pragma once
#include "CommandParser.h"
#include "../data_management/DataManager.h"
#include "ICommand.h"
#include <string>
#include <memory>
#include <unordered_map>
#include <string>

class CommandExecutor {
private:
    // mapping of command names to their corresponding ICommand implementations
    std::unordered_map<std::string, std::unique_ptr<ICommand>> commands;

public:
    CommandExecutor(DataManager& dm);
    
    // Executes the command represented by the ParsedCommand object and returns the response string
    std::string execute(const ParsedCommand& pc);

    // add a command to the command map, currently used in testing
    void registerCommand(const std::string& commandName, std::unique_ptr<ICommand> command);

    // mapping of status codes to response strings 
    // static for an easy access for command implementations
    static inline const std::unordered_map<int, std::string> statusMap = {
        {100, ""}, // for help command, the help message will be retuned as the second element of the pair returned from execute()
        {200, "200 Ok\n"},
        {201, "201 Created\n"},
        {204, "204 No Content\n"},
        {400, "400 Bad Request\n"},
        {404, "404 Not Found\n"}
    };
};