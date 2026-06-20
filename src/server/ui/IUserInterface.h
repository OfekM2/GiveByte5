#pragma once

class IUserInterface {
public:
    virtual ~IUserInterface() = default;
    
    // Starts the main interaction loop
    virtual void run() = 0;
};