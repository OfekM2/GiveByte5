#pragma once
#include "ADD_abstract.h"
#include <vector>
#include <string>

class POST_command : public ADD_abstract {
public:
    POST_command(DataManager& dm) : ADD_abstract(dm) {}

    // Executes the POST command with the given arguments and returns a pair of status code and an empty response message
    std::pair<int, std::string> execute(std::vector<std::string> args) override;
};