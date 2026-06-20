#include <gtest/gtest.h>
#include "../src/server/commands/PATCH_command.h"
#include "../src/server/data_management/DataManager.h"
#include <vector>
#include <string>

class PatchCommandTest : public ::testing::Test {
protected:
    DataManager* dm;
    PATCH_command* patchCmd;

    void SetUp() override {
        dm = new DataManager(nullptr);
        patchCmd = new PATCH_command(*dm);
    }

    void TearDown() override {
        delete patchCmd;
        delete dm;
    }
};

TEST_F(PatchCommandTest, MissingArgumentsReturns400) {
    std::vector<std::string> args = {"1"};
    auto result = patchCmd->execute(args);
    
    EXPECT_EQ(result.first, 400);
}

TEST_F(PatchCommandTest, UserDoesNotExistReturns404) {
    std::vector<std::string> args = {"999", "101"};
    auto result = patchCmd->execute(args);
    
    EXPECT_EQ(result.first, 404);
}

TEST_F(PatchCommandTest, ValidPatchReturns204) {
    dm->addNewData("1", {"100"});
    
    std::vector<std::string> args = {"1", "101", "102"};
    auto result = patchCmd->execute(args);
    
    EXPECT_EQ(result.first, 204);
    
    EXPECT_TRUE(dm->getDataList().at("1").hasWatched("101"));
    EXPECT_TRUE(dm->getDataList().at("1").hasWatched("102"));
}