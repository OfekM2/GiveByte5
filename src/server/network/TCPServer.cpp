#include "TCPServer.h"
#include <iostream>
#include <sys/socket.h>
#include <unistd.h>
#include <cstring>
#include <netinet/in.h>

using namespace std;

TCPServer::~TCPServer() {
    if (server_fd != -1) {
        close(server_fd);
    }
}

bool TCPServer::setup() {
    server_fd = socket(AF_INET, SOCK_STREAM, 0);
    if (server_fd < 0) {
        // cerr << "Failed to create socket." << endl;
        return false;
    }

    int opt = 1;
    if (setsockopt(server_fd, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt))) {
        // cerr << "setsockopt failed." << endl;
        return false;
    }

    struct sockaddr_in address;
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = INADDR_ANY; 
    address.sin_port = htons(port);       
    if (bind(server_fd, (struct sockaddr*)&address, sizeof(address)) < 0) {
        // cerr << "Bind failed on port " << port << endl;
        return false;
    }

    if (listen(server_fd, 1) < 0) {
        // cerr << "Listen failed." << endl;
        return false;
    }

    return true;
}

void TCPServer::run() {
    if (!setup()) {
        return;
    }
    // Main loop to accept and handle client connections
    while (true) {
        struct sockaddr_in client_addr;
        socklen_t client_len = sizeof(client_addr);
        // Accept a new client connection. This call will block until a client connects.
        int client_fd = accept(server_fd, (struct sockaddr*)&client_addr, &client_len);
        
        // If accept fails, log the error and continue to the next iteration to accept another connection
        if (client_fd < 0) {
            // cerr << "Error on accept" << endl;
            continue;
        }
        
        clientHandler.handle(client_fd);
        
        close(client_fd);
    }
}