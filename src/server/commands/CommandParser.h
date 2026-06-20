#pragma once
#include <string>
#include <vector>

// Structure for holding the parsed command data
struct ParsedCommand {
    std::string command;                // command name
    std::vector<std::string> arguments; // arguments for the command
};

class CommandParser {
public:
    // Parse a string representing a command and it's arguments and return a ParsedCommand struct
    ParsedCommand parse(const std::string& input);
};