#include "BufferParser.h"
#include <string>
#include <vector>

using namespace std;

vector<string> BufferParser::parseBuffer(const char* buffer, size_t buffer_size) {
    internalBuffer.append(buffer, buffer_size); // Append new data to internal buffer
    
    vector<string> parsedLines; // Vector to hold complete lines extracted from the buffer
    int pos = 0;
    while ((pos = internalBuffer.find('\n')) != string::npos) {
        string line = internalBuffer.substr(0, pos); // Extract the line up to the newline character
        parsedLines.push_back(line); // Add the line to the parsed lines vector
        internalBuffer.erase(0, pos + 1); // Remove the processed line from the internal buffer (+1 for '\n')
    }
    
    return parsedLines; // Return the vector of parsed lines
};
