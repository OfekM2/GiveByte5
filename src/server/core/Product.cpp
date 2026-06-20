#include "Product.h"

using namespace std;    

// Constructor using initialization list
Product::Product(string id) : id(id) {}

// Returns the product name
string Product::getId() const {
    return id;
}