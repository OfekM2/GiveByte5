#include "TxtRepository.h"
#include <fstream>
#include <sstream>

using namespace std;

unordered_map<string, set<string>> TxtRepository::loadAllData() {
    // create an empty map to hold the data
    unordered_map<string, set<string>> data;

    // Open file for reading and check if file opened successfully
    ifstream file(filePath);

    if (!file.is_open()) {
        return data; // Return the empty map if file cannot be opened
    }

    string line;
    
    // Read the file line by line
    while (getline(file, line)) {
        // Remove trailing carriage return (\r) if it exists to prevent silent bugs
        if (!line.empty() && line.back() == '\r') {
            line.pop_back();
        }
        
        // Skip if the line cannot be read
        if (line.empty()) {
            continue; 
        }

        stringstream ss(line);
        string segment;

        // Read the first segment as UserID
        if (getline(ss, segment, ',')) {
            string userId = segment;
            
            // Read the rest of the segments as ProductIDs and insert them into the set for this userID
            while (getline(ss, segment, ',')) {
                data[userId].insert(segment);
            }
        }
    }

    file.close();
    return data;
}

void TxtRepository::saveAllData(const unordered_map<string, User>& data) {
    // Open file for writing
    ofstream file(filePath);

    // Check if file opened successfully
    if (!file.is_open()) {
        return;
    }

    // Write map data to CSV format
    for (const auto& userPair : data) {
        string userId = userPair.first;
        file << userId;
        
        // Access the set directly from the User object
        for (const std::string& productId : userPair.second.getWatchedProducts()) {
            file << "," << productId;
        }
        file << "\n";
    }

    // Close the file
    file.close();
}

void TxtRepository::appendUserProducts(const string& userId, const set<string>& products) {
    // Open file for appending
    ofstream file(filePath, ios::app); 

    // Check if file opened successfully
    if (!file.is_open()) {
        return;
    }
    // Check if the file is missing a newline at the end before appending
    if (isFileMissingNewline()) {
        file << "\n";
    }

    // Write the new data as a single new line
    file << userId;
    for (const string& productId : products) {
        file << "," << productId;
    }
    file << "\n";

    // Close the file
    file.close();
}

bool TxtRepository::isFileMissingNewline() const {
    bool needsNewline = false;
    
    // Open the file with the reading cursor positioned at the end
    ifstream checkFile(filePath, ios::ate); 
    
    // Check if file is open and not completely empty
    if (checkFile.is_open() && checkFile.tellg() > 0) {
        
        // Move the cursor one character back from the end of the file
        checkFile.seekg(-1, ios::end);
        
        // Read that single character
        char lastChar;
        checkFile.get(lastChar);
        
        // Mark true if the last character is not a newline
        if (lastChar != '\n') {
            needsNewline = true;
        }
        checkFile.close();
    }
    
    return needsNewline;
}