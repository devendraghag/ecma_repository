/*
Program: 09 - backslash
Difficulty: Hard
Feature: RegExp escape
Edition: ES2025
Concept: backslash
What you will learn:
Escape dynamic literal text before embedding it into a regex source. Focus: backslash.
*/

if (typeof RegExp.escape === "function") {
    console.log(new RegExp(RegExp.escape("a\\b")).test("a\\b"));
} else {
    console.log("SKIP: RegExp escape is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: RegExp escape is not supported by this runtime
*/
