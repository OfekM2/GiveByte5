#include "DELETE_command.h"
#include "../data_management/DataManager.h"

using namespace std;

pair<int, string> DELETE_command::execute(vector<string> args) {
    // Input validation - 400 Bad Request
    if (!isValid(args)) {
        return {400, ""};
    }

    // Logic validation - 404 Not Found
    if (!isLogicValid(args)) {
        return {404, ""};
    }

    string userId = args[0]; // user id is the first argument
    set<string> productsToRemove(args.begin() + 1, args.end()); // the rest of the arguments are product ids to remove

    // Remove the products from the user's watched list in DataManager
    dataManager.removeUserWatchedProducts(userId, productsToRemove);

    return {204, ""}; // Return 200 OK with an empty payload
}

bool DELETE_command::isValid(vector<string> args) {
    // Validation: Must have at least 1 UserID and 1 ProductID
    if (args.size() < 2) {
        return false;
    }

    return true;
}

bool DELETE_command::isLogicValid(vector<string> args) {
    string userId = args[0]; // user id is the first argument

    // Validation: UserID must exist in the system
    if (!dataManager.userExists(userId)) {
        return false;  
    }

    for (size_t i = 1; i < args.size(); ++i) {
        string productId = args[i];

        // Validation: ProductID must be in the user's watched list
        if (!dataManager.getDataList().at(userId).hasWatched(productId)) {
            return false;  
        }
    }

    return true;
};