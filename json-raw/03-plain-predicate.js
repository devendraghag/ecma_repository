/*
Program: 03 - plain predicate
Difficulty: Easy
Feature: Raw JSON
Edition: ES2026
Concept: plain predicate
What you will learn:
Embed validated primitive JSON text into serialization without number precision loss. Focus: plain predicate.
*/

if (
    typeof JSON.rawJSON === "function" &&
    typeof JSON.isRawJSON === "function"
) {
    console.log(JSON.isRawJSON({ rawJSON: "1" }));
} else {
    console.log("SKIP: Raw JSON is not supported by this runtime");
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: Raw JSON is not supported by this runtime
*/
