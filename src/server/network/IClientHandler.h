#pragma once

class IClientHandler {
public:
    virtual ~IClientHandler() = default;
    
    // handle a single client connection, given the client's socket file descriptor
    virtual void handle(int client_fd) = 0;
};