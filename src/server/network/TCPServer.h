#pragma once
#include "IClientHandler.h"

class TCPServer {
private:
    int port;                      // server port number
    int server_fd;                 // file descriptor for the server socket
    IClientHandler& clientHandler; // reference to the client handler that will process incoming client connections

    // sets up the server socket, binds it to the specified port, and starts listening for incoming connections
    // returns true if the setup was successful, false otherwise
    bool setup();

public:
    // constructor - takes the server port and a reference to an IClientHandler
    TCPServer(int server_port, IClientHandler& handler) 
        : port(server_port), clientHandler(handler), server_fd(-1) {}

    // runs the server, accepting incoming client connections and delegating them to the client handler
    void run();

    ~TCPServer();
};