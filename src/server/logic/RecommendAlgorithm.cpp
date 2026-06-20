#include "RecommendAlgorithm.h"
#include "../core/User.h"
#include <vector>
#include <string>
#include <unordered_map>
#include <set>
#include <algorithm>

using namespace std;

int RecommendAlgorithm::calculateRank(const set<string>& productsA, const set<string>& productsB) const {
    int rank = 0;
    auto it1 = productsA.begin();
    auto it2 = productsB.begin();

    // Iterate through both sorted sets to find common elements efficiently
    while (it1 != productsA.end() && it2 != productsB.end()) {
        if (*it1 < *it2) {
            ++it1;
        } else if (*it2 < *it1) {
            ++it2;
        } else {
            // Match found
            rank++;
            ++it1;
            ++it2;
        }
    }
    return rank;
}

vector<string> RecommendAlgorithm::extractTopRecommendations(const unordered_map<string, int>& productScores) const {
    vector<string> recommendations;
    
    // Move scores to a vector for sorting
    vector<pair<string, int>> scoresVec(productScores.begin(), productScores.end());

    // Sort by score descending, then by Product ID lexicographically ascending
    sort(scoresVec.begin(), scoresVec.end(), [](const pair<string, int>& a, const pair<string, int>& b) {
        if (a.second != b.second) {
            return a.second > b.second; 
        }
        return a.first < b.first;  
    });

    // Extract up to the top 10 products
    int count = 0;
    for (const auto& pair : scoresVec) {
        if (count >= 10) {
            break;
        }
        recommendations.push_back(pair.first);
        count++;
    }

    return recommendations;
}


vector<string> RecommendAlgorithm::recommend(
    const unordered_map<string, User>& users, 
    const string& requesterId, 
    const string& targetProductId) 
{
    vector<string> recommendations;


    auto requesterIt = users.find(requesterId);
    if (requesterIt == users.end()) {
        return recommendations; 
    }

    const User& requester = requesterIt->second;
    const set<string>& reqProducts = requester.getWatchedProducts();

    unordered_map<string, int> productScores;

    // Single Pass Filtering and Scoring
    for (const auto& pair : users) {
        const string& currentUserId = pair.first;
        const User& currentUser = pair.second;

        // Skip the requester themselves
        if (currentUserId == requesterId) {
            continue;
        }

        const set<string>& currProducts = currentUser.getWatchedProducts();

        // Skip users who haven't watched the target product
        if (currProducts.count(targetProductId) == 0) {
            continue;
        }

        // Calculate Rank using the helper function
        int rank = calculateRank(reqProducts, currProducts);

        // Distribute points
        if (rank > 0) {
            for (const string& product : currProducts) {
                // Do not recommend the target product or already watched products
                if (product == targetProductId || reqProducts.count(product) > 0) {
                    continue;
                }
                
                // Add the rank to the product's total score
                productScores[product] += rank;
            }
        }
    }

    return extractTopRecommendations(productScores);
}