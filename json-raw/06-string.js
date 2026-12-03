/*
Program: 06 - string
Difficulty: Medium
Feature: Raw JSON
Edition: ES2026
Concept: string
What you will learn:
Embed validated primitive JSON text into serialization without number precision loss. Focus: string.
*/

if (
    typeof JSON.rawJSON === "function" &&
    typeof JSON.isRawJSON === "function"
) {
    console.log(JSON.stringify(JSON.rawJSON('"hello"')));
} else {
    console.log("SKIP: Raw JSON is not supported by this runtime");
}
/*
Expected Output (when supported):

"hello"

Unsupported runtime output:
SKIP: Raw JSON is not supported by this runtime
*/
