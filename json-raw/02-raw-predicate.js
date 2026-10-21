/*
Program: 02 - raw predicate
Difficulty: Easy
Feature: Raw JSON
Edition: ES2026
Concept: raw predicate
What you will learn:
Embed validated primitive JSON text into serialization without number precision loss. Focus: raw predicate.
*/

if (
    typeof JSON.rawJSON === "function" &&
    typeof JSON.isRawJSON === "function"
) {
    console.log(JSON.isRawJSON(JSON.rawJSON("1")));
} else {
    console.log("SKIP: Raw JSON is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Raw JSON is not supported by this runtime
*/
