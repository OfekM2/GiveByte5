#include "ICommand.h"
#include "help_command.h"
#include "../data_management/DataManager.h"
#include <vector>
#include <string>
#include <utility>

using namespace std;

pair<int, string> help_command::execute(vector<string> args) {
    // Help command should not have any arguments - 400 Bad Request
    if (!isValid(args)) {
        return {400, ""};
    }
    
    // return the help message with status code 100 for help command
    string helpMessage = "DELETE, arguments: [userid] [productid1] [productid2] ...\n"
                         "GET, arguments: [userid] [productid]\n"
                         "PATCH, arguments: [userid] [productid1] [productid2] ...\n"
                         "POST, arguments: [userid] [productid1] [productid2] ...\n"
                         "help\n";
                         
    return {100, helpMessage};
}

bool help_command::isValid(vector<string> args) {
    return args.empty();
}