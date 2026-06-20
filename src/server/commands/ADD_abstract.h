#pragma once
#include "ICommand.h"
#include <vector>
#include <string>

using namespace std;
class ADD_abstract : public ICommand {

// shared functions for POST and PATCH
protected:
    // updates the data of an existing user in the system
    void updateData(const vector<string> args);
    
    // check if the command is valid
    bool isValid(const vector<string> args);
    
    // check a the user exists in the system 
    bool isExist(const vector<string> args);

public:
    ADD_abstract(DataManager& dm) : ICommand(dm) {}
    virtual ~ADD_abstract() = default;

};
