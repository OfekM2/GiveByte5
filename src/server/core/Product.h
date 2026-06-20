#pragma once
#include <string>
#include <set>

class Product {
private:
    // product ID
    std::string id;

public:
    // constructor - initialize the product with an ID
    Product(std::string id);
    
    // get the product ID
    std::string getId() const;
};