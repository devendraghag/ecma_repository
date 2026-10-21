/*
Program: 08 - object disallowed
Difficulty: Hard
Feature: Raw JSON
Edition: ES2026
Concept: object disallowed
What you will learn:
Embed validated primitive JSON text into serialization without number precision loss. Focus: object disallowed.
*/

if (
    typeof JSON.rawJSON === "function" &&
    typeof JSON.isRawJSON === "function"
) {
    try {
        JSON.rawJSON('{"a":1}');
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log("SKIP: Raw JSON is not supported by this runtime");
}
/*
Expected Output (when supported):

SyntaxError

Unsupported runtime output:
SKIP: Raw JSON is not supported by this runtime
*/
