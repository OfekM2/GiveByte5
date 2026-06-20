#pragma once
#include "../core/User.h"
#include <vector>
#include <string>
#include <unordered_map>
#include <set>

class RecommendAlgorithm {
public:
    // get a list of recommended product IDs based on the recommendation algorithm
    std::vector<std::string> recommend(
        const std::unordered_map<std::string, User>& users, 
        const std::string& requesterId, 
        const std::string& targetProductId);

private:
    // calculate a rank for a given set of products based on the number of shared products with the requester
    int calculateRank(const std::set<std::string>& productsA, const std::set<std::string>& productsB) const;
    // extract the top 10 recommended product IDs based on their calculated ranks
    std::vector<std::string> extractTopRecommendations(const std::unordered_map<std::string, int>& productScores) const;
};