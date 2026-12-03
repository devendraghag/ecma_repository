/*
Program: 05 - null
Difficulty: Medium
Feature: Raw JSON
Edition: ES2026
Concept: null
What you will learn:
Embed validated primitive JSON text into serialization without number precision loss. Focus: null.
*/

if (
    typeof JSON.rawJSON === "function" &&
    typeof JSON.isRawJSON === "function"
) {
    console.log(JSON.stringify(JSON.rawJSON("null")));
} else {
    console.log("SKIP: Raw JSON is not supported by this runtime");
}
/*
Expected Output (when supported):

null

Unsupported runtime output:
SKIP: Raw JSON is not supported by this runtime
*/
