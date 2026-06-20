#include "POST_command.h"

using namespace std;

pair<int, string> POST_command::execute(vector<string> args) {
    if (!isValid(args)) {
        return {400, ""};
    }

    if (isExist(args)) {
        return {404, ""};    
    }
    
    updateData(args);
    return {201, ""};
}