#include <gtest/gtest.h>
#include "../src/server/commands/CommandParser.h"

// Test standard parsing with single spaces
TEST(CommandParserTest, ParseStandardInput) {
    CommandParser parser;
    ParsedCommand result = parser.parse("add 1 101 102");

    EXPECT_FALSE(result.command.empty());
    EXPECT_EQ(result.command, "add");
    ASSERT_EQ(result.arguments.size(), 3);
    EXPECT_EQ(result.arguments[0], "1");
    EXPECT_EQ(result.arguments[1], "101");
    EXPECT_EQ(result.arguments[2], "102");
}

// Test parsing with multiple spaces
TEST(CommandParserTest, ParseWithExtraSpaces) {
    CommandParser parser;
    ParsedCommand result = parser.parse("   recommend    2   201   ");

    EXPECT_FALSE(result.command.empty());
    EXPECT_EQ(result.command, "recommend");
    ASSERT_EQ(result.arguments.size(), 2);
    EXPECT_EQ(result.arguments[0], "2");
    EXPECT_EQ(result.arguments[1], "201");
}

// Test parsing an unrecognized command
TEST(CommandParserTest, ParseUnknownCommand) {
    CommandParser parser;
    ParsedCommand result = parser.parse("foo 1");

    EXPECT_FALSE(result.command.empty());
    EXPECT_EQ(result.command, "foo");
    ASSERT_EQ(result.arguments.size(), 1);
    EXPECT_EQ(result.arguments[0], "1");
}

// Test empty input or input with only spaces
TEST(CommandParserTest, ParseEmptyInput) {
    CommandParser parser;
    ParsedCommand result1 = parser.parse("");
    ParsedCommand result2 = parser.parse("      ");

    EXPECT_TRUE(result1.command.empty());
    EXPECT_TRUE(result2.command.empty());
}