#include "GET_command.h"
#include "../logic/RecommendAlgorithm.h"
#include "../data_management/DataManager.h"
#include <string>
#include <iostream>


using namespace std;

pair<int, string> GET_command::execute(vector<string> args) {
    // Input validation - 400 Bad Request
    if (!isValid(args)) {
        return {400, ""};
    }

    // Logic validation - 404 Not Found
    if (!isValidLogic(args)) {
        return {404, ""};
    }

    string userId = args[0]; // user id is the first argument
    string productId = args[1]; // product id is the second argument
    auto allUsersData = dataManager.getDataList(); // Get the data list from DataManager
    
    // Get the recommendations from the algorithm
    RecommendAlgorithm algo;
    vector<string> recommendations = algo.recommend(allUsersData, userId, productId); 

    // Format the recommendations into a payload string and return with 200 Ok
    string payload = formatPayload(recommendations);
    return {200, payload};
}

bool GET_command::isValid(vector<string> args) {
    // Validation: Must have exactly 1 UserID and 1 ProductID
    if (args.size() != 2) {
        return false;
    }

    return true;
}

bool GET_command::isValidLogic(vector<string> args) {
    string userId = args[0]; // user id is the first argument
    string productId = args[1]; // product id is the second argument

    // Validation: UserID must exist in the system
    if (!dataManager.userExists(userId)) {
        return false;  
    }

    return true;
};

string GET_command::formatPayload(const vector<string>& recommendations) {
    // Start with a newline as specified in the requirements
    // The status string in executor already ends with a newline so only one additional newline added here
    string payload = "\n";

    // Return just the newlines if there are no recommendations
    if (recommendations.empty()) {
        return payload + "\n";
    }

    // append each recommended product ID followed by a sapce 
    for (size_t i = 0; i < recommendations.size() - 1; ++i) {
        payload += recommendations[i] + " ";
    }

    // append the last product ID followed by a newline
    payload += recommendations.back() + "\n";
    return payload;
}