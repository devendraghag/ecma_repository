/*
Program: 04 - boolean
Difficulty: Medium
Feature: Raw JSON
Edition: ES2026
Concept: boolean
What you will learn:
Embed validated primitive JSON text into serialization without number precision loss. Focus: boolean.
*/

if (
    typeof JSON.rawJSON === "function" &&
    typeof JSON.isRawJSON === "function"
) {
    console.log(JSON.stringify(JSON.rawJSON("true")));
} else {
    console.log("SKIP: Raw JSON is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Raw JSON is not supported by this runtime
*/
