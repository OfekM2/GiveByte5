#pragma once
#include <string>
#include <vector>

class BufferParser {
    private:
        // internal buffer to hold incomplete data between calls to parseBuffer
        std::string internalBuffer;

    public:
        // constructor
        BufferParser() = default;
        
        // parses the input buffer and returns a list of complete commands extracted from the buffer
        std::vector<std::string> parseBuffer(const char* buffer, size_t buffer_size);   
};