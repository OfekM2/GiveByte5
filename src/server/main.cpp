#include <iostream>
#include <string>
#include "data_management/TxtRepository.h"
#include "data_management/DataManager.h"
#include "commands/CommandExecutor.h"
#include "network/ClientHandler.h"
#include "network/TCPServer.h"

using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 2) {
        return 1;
    }

    int port = stoi(argv[1]);

    TxtRepository repo("data/database.txt");
    
    DataManager dataManager(&repo);
    dataManager.initData();

    CommandExecutor executor(dataManager);
    ClientHandler clientHandler(executor);

    TCPServer server(port, clientHandler);
    server.run();
    
    return 0;
}