#include "CommandParser.h"
#include <sstream>

 using namespace std;

ParsedCommand CommandParser::parse(const string& input) {
    ParsedCommand result;
    istringstream iss(input);
    string token;

    if (iss >> result.command) {
        while (iss >> token) {
            result.arguments.push_back(token);
        }
    }

    return result;
}