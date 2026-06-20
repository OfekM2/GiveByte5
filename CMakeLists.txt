cmake_minimum_required(VERSION 3.14)
project(GiveByte)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include(FetchContent)
FetchContent_Declare(
    googletest
    GIT_REPOSITORY https://github.com/google/googletest.git
    GIT_TAG release-1.12.1
)
FetchContent_MakeAvailable(googletest)


# Source File Groups

set(CORE_SOURCES src/server/core/User.cpp src/server/core/Product.cpp)
set(DATA_SOURCES src/server/data_management/DataManager.cpp src/server/data_management/TxtRepository.cpp)
set(LOGIC_SOURCES src/server/logic/RecommendAlgorithm.cpp)
set(NETWORK_SOURCES src/server/network/TCPServer.cpp src/server/network/BufferParser.cpp src/server/network/ClientHandler.cpp)
set(UI_SOURCES src/server/ui/CliUserInterface.cpp)

set(COMMAND_SOURCES
    src/server/commands/ADD_abstract.cpp
    src/server/commands/CommandExecutor.cpp
    src/server/commands/CommandParser.cpp
    src/server/commands/POST_command.cpp
    src/server/commands/PATCH_command.cpp
    src/server/commands/DELETE_command.cpp
    src/server/commands/GET_command.cpp
    src/server/commands/help_command.cpp
)

# Combine all library sources to easily link them to both the main app and the tests
set(ALL_APP_SOURCES 
    ${CORE_SOURCES} 
    ${DATA_SOURCES} 
    ${COMMAND_SOURCES} 
    ${LOGIC_SOURCES} 
    ${NETWORK_SOURCES} 
    ${UI_SOURCES}
)

# Main Executable (The Server)

add_executable(give_byte src/server/main.cpp ${ALL_APP_SOURCES})


# Test Executable (All Tests Combined)

# Find all test files dynamically
#file(GLOB TEST_SOURCES "tests/*.cpp")

# Create a single executable for all tests
#add_executable(give_byte_tests ${TEST_SOURCES} ${ALL_APP_SOURCES})

#add_executable(run_delete_tests ${ALL_APP_SOURCES})
