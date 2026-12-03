/*
Program: 05 - hyphen
Difficulty: Medium
Feature: RegExp escape
Edition: ES2025
Concept: hyphen
What you will learn:
Escape dynamic literal text before embedding it into a regex source. Focus: hyphen.
*/

if (typeof RegExp.escape === "function") {
    console.log(new RegExp(RegExp.escape("a-b"), "u").test("a-b"));
} else {
    console.log("SKIP: RegExp escape is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: RegExp escape is not supported by this runtime
*/
