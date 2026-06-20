#include "ADD_abstract.h"


using namespace std;

// updates the data of an existing user in the system
void ADD_abstract::updateData(vector<string> args) {
    set<string> products;
    for (int i = 1; i < args.size(); ++i) {
        products.insert(args[i]);
    }
    dataManager.addNewData(args[0], products);
}


bool ADD_abstract::isValid(vector<string> args) {
    if (args.size() < 2) {
        return false;    
    }
    return true;
}

bool ADD_abstract::isExist(vector<string> args) {
    // Validation: UserID must exist in the system
    // If the user does not exist, return 404 Not Found
    string userId = args[0];
    return dataManager.userExists(userId);
}