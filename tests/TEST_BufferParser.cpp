#include <gtest/gtest.h>
#include <string>
#include <vector>
#include <cstring>
#include "../src/server/network/BufferParser.h"

class BufferParserTest : public ::testing::Test {
protected:
    BufferParser parser;
    
    // SetUp is called before each test. The parser is instantiated freshly,
    // so the internal buffer starts empty for every test case.
    void SetUp() override {}
};

TEST_F(BufferParserTest, NoCommandWhenDataIsIncomplete) {
    // Send data without the '\n' delimiter
    const char* data = "GET 1 104";
    std::vector<std::string> result = parser.parseBuffer(data, std::strlen(data));
    
    // Should return an empty vector because no command is complete yet
    EXPECT_TRUE(result.empty());
}

TEST_F(BufferParserTest, ExtractsSingleCompleteCommand) {
    // Send a complete command with the delimiter
    const char* data = "GET 1 104\n";
    std::vector<std::string> result = parser.parseBuffer(data, std::strlen(data));
    
    // Must return exactly one command
    ASSERT_EQ(result.size(), 1);
    
    // The extracted command should NOT include the '\n' delimiter
    EXPECT_EQ(result[0], "GET 1 104");
}

TEST_F(BufferParserTest, ExtractsMultipleCommandsFromSingleBuffer) {
    // Simulate receiving multiple commands in a single recv() OS call
    const char* data = "GET 1\nPOST 2 101\nGET 3\n";
    std::vector<std::string> result = parser.parseBuffer(data, std::strlen(data));
    
    // Must extract all three commands
    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "GET 1");
    EXPECT_EQ(result[1], "POST 2 101");
    EXPECT_EQ(result[2], "GET 3");
}

TEST_F(BufferParserTest, HandlesFragmentedCommandsAcrossCalls) {
    // Simulate TCP fragmentation where a command arrives in two chunks
    const char* chunk1 = "GET 1 ";
    std::vector<std::string> result1 = parser.parseBuffer(chunk1, std::strlen(chunk1));
    
    // Still waiting for '\n'
    EXPECT_TRUE(result1.empty());

    // Second chunk arrives and completes the command
    const char* chunk2 = "104\n";
    std::vector<std::string> result2 = parser.parseBuffer(chunk2, std::strlen(chunk2));
    
    // Now it should return the fully assembled command
    ASSERT_EQ(result2.size(), 1);
    EXPECT_EQ(result2[0], "GET 1 104");
}

TEST_F(BufferParserTest, HandlesMixedCompleteAndIncompleteCommands) {
    // Receive two complete commands and the beginning of a third one
    const char* data1 = "GET 1\nPOST 2\nGE";
    std::vector<std::string> result1 = parser.parseBuffer(data1, std::strlen(data1));
    
    // Only the first two should be extracted
    ASSERT_EQ(result1.size(), 2);
    EXPECT_EQ(result1[0], "GET 1");
    EXPECT_EQ(result1[1], "POST 2");

    // The remainder ("GE") should stay in the internal buffer.
    // Now, send the rest of the third command
    const char* data2 = "T 3\n";
    std::vector<std::string> result2 = parser.parseBuffer(data2, std::strlen(data2));
    
    // The third command should now be assembled and returned
    ASSERT_EQ(result2.size(), 1);
    EXPECT_EQ(result2[0], "GET 3");
}

TEST_F(BufferParserTest, HandlesConsecutiveDelimiters) {
    // Simulate a client sending excessive newlines (e.g., hitting Enter multiple times)
    const char* data = "GET 1\n\nPOST 2\n";
    std::vector<std::string> result = parser.parseBuffer(data, std::strlen(data));
    
    // It should extract 3 items, where the middle one is an empty string
    ASSERT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "GET 1");
    EXPECT_EQ(result[1], ""); // Empty string caused by the consecutive '\n'
    EXPECT_EQ(result[2], "POST 2");
}