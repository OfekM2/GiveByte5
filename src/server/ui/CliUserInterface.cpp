#include "CliUserInterface.h"
#include <iostream>
#include <string>

using namespace std;

void CliUserInterface::run() {
    string line;
    
    // Main loop - reads input line by line
    while (getline(cin, line)) {
        // Remove trailing carriage return (\r) if present from terminal input
        if (!line.empty() && line.back() == '\r') {
            line.pop_back();
        }
        
        if (line.empty()) continue;

        // parse the raw input string into a structured command
        ParsedCommand pc = parser.parse(line);
        
        // execute the logic if command is valid
        if (!pc.command.empty()) {
            executor.execute(pc);
        }
    }
}