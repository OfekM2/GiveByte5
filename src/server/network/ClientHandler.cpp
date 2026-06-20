#include "ClientHandler.h"
#include <iostream>
#include <sys/socket.h>
#include <unistd.h>
#include <vector>

using namespace std;

void ClientHandler::handle(int client_fd) {
    char buffer[4096];
    BufferParser bufferParser;
    ssize_t bytesRead;
    
    while((bytesRead = recv(client_fd, buffer, sizeof(buffer), 0)) > 0) {
        vector<string> commandLines = bufferParser.parseBuffer(buffer, bytesRead); 
        for (const string& line : commandLines) {
            auto parsedCommand = parser.parse(line);
            string response = executor.execute(parsedCommand);
            
            ssize_t sentBytes = send(client_fd, response.c_str(), response.length(), 0);
            
            if (sentBytes < 0) {
                cerr << "Failed to send response to client. Stopping execution." << endl;
                break; 
            }
        }
    }
    
    if (bytesRead == 0) {
        // cout << "Client disconnected normally." << endl;
        return; // Client disconnected normally
    } else if (bytesRead < 0) {
        // cerr << "Error reading from client" << endl;
        return; // Error reading from client
    }
}