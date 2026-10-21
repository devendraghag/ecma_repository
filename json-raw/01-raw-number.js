/*
Program: 01 - raw number
Difficulty: Easy
Feature: Raw JSON
Edition: ES2026
Concept: raw number
What you will learn:
Embed validated primitive JSON text into serialization without number precision loss. Focus: raw number.
*/

if (
    typeof JSON.rawJSON === "function" &&
    typeof JSON.isRawJSON === "function"
) {
    console.log(JSON.stringify({ n: JSON.rawJSON("9007199254740993") }));
} else {
    console.log("SKIP: Raw JSON is not supported by this runtime");
}
/*
Expected Output (when supported):

{"n":9007199254740993}

Unsupported runtime output:
SKIP: Raw JSON is not supported by this runtime
*/
