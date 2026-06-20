#include <gtest/gtest.h>
#include "../src/server/commands/POST_command.h"
#include "../src/server/data_management/DataManager.h"
#include "../src/server/data_management/IDataRepository.h"
#include "../src/server/core/User.h"
#include <unordered_map>
#include <set>
#include <string>
#include <vector>

class MockDataRepository : public IDataRepository {
public:
    virtual ~MockDataRepository() = default;
    std::unordered_map<std::string, std::set<std::string>> loadAllData() override { return {}; }
    void saveAllData(const std::unordered_map<std::string, User>& data) override {}
    void appendUserProducts(const std::string& userId, const std::set<std::string>& products) override {}
};

class POST_commandTest : public ::testing::Test {
protected:
    MockDataRepository mockRepo;
    DataManager dm;
    POST_command* command;

public:
    POST_commandTest() : mockRepo(), dm(&mockRepo), command(nullptr) {}

protected:
    void SetUp() override {
        command = new POST_command(dm);
    }

    void TearDown() override {
        delete command;
    }
};

TEST_F(POST_commandTest, ValidNewUserReturns201) {
    std::vector<std::string> args = {"100", "1", "2", "3"};
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 201);
}

TEST_F(POST_commandTest, ExistingUserReturns400) {
    std::vector<std::string> args = {"200", "5", "6"};
    command->execute(args); 
    std::pair<int, std::string> result = command->execute(args); 
    
    EXPECT_EQ(result.first, 404); 
}

TEST_F(POST_commandTest, MissingArgumentsReturns400) {
    std::vector<std::string> args = {"300"}; 
    std::pair<int, std::string> result = command->execute(args);
    
    EXPECT_EQ(result.first, 400);
}