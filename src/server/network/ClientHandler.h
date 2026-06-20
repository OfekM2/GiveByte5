#pragma once
#include "IClientHandler.h"
#include "../commands/CommandParser.h"
#include "../commands/CommandExecutor.h"
#include "BufferParser.h"

class ClientHandler : public IClientHandler {
private:
    // Parser to convert raw command strings into structured Command objects
    CommandParser parser;

    // Executor to execute the parsed Command objects and generate responses
    CommandExecutor& executor;

public:
    // constructor - takes a reference to a CommandExecutor
    ClientHandler(CommandExecutor& exec) : executor(exec) {}
    
    // handles a single client connection given the client's socket file descriptor
    void handle(int client_fd) override;
};