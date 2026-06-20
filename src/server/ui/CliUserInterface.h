#pragma once
#include "IUserInterface.h"
#include "../commands/CommandParser.h"
#include "../commands/CommandExecutor.h"

class CliUserInterface : public IUserInterface {
private:
    CommandParser parser;
    CommandExecutor& executor;

public:
    // Receives a reference to the executor to handle commands
    CliUserInterface(CommandExecutor& exec) : executor(exec) {}
    
    void run() override;
};