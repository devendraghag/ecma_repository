/*
Program: 09 - frozen wrapper
Difficulty: Hard
Feature: Raw JSON
Edition: ES2026
Concept: frozen wrapper
What you will learn:
Embed validated primitive JSON text into serialization without number precision loss. Focus: frozen wrapper.
*/

if (
    typeof JSON.rawJSON === "function" &&
    typeof JSON.isRawJSON === "function"
) {
    console.log(Object.isFrozen(JSON.rawJSON("1")));
} else {
    console.log("SKIP: Raw JSON is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Raw JSON is not supported by this runtime
*/
