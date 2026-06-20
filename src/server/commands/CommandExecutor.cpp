#include "CommandExecutor.h"
#include "ICommand.h"
#include "../logic/RecommendAlgorithm.h"
#include "POST_command.h"
#include "PATCH_command.h"
#include "DELETE_command.h"
#include "GET_command.h"
#include "help_command.h"
#include <unordered_map>
#include <iostream>
#include <algorithm>

using namespace std;

CommandExecutor::CommandExecutor(DataManager& dm) {
    // register all commands in the commands map
    commands.emplace("POST", make_unique<POST_command>(dm));
    commands.emplace("PATCH", make_unique<PATCH_command>(dm));
    commands.emplace("DELETE", make_unique<DELETE_command>(dm));
    commands.emplace("GET", make_unique<GET_command>(dm));
    commands.emplace("HELP", make_unique<help_command>(dm));
}

string CommandExecutor::execute(const ParsedCommand& pc) {
    // Convert command name to uppercase 
    string command = pc.command;
    transform(command.begin(), command.end(), command.begin(), ::toupper); 
    
    // Check if the command exists in the map
    auto cm = commands.find(command);
    if (cm == commands.end()) {
        return statusMap.at(400); // 400 Bad Request for unknown command
    }

    pair<int, string> status = cm->second->execute(pc.arguments);
    string response = statusMap.at(status.first) + status.second; // Map status code to response string and append any output

    return response;
}

// add a new command to the executor, used for testing purposes currently 
void CommandExecutor::registerCommand(const string& commandName, unique_ptr<ICommand> command) {
    commands[commandName] = move(command);
};