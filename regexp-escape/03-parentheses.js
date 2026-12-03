/*
Program: 03 - parentheses
Difficulty: Easy
Feature: RegExp escape
Edition: ES2025
Concept: parentheses
What you will learn:
Escape dynamic literal text before embedding it into a regex source. Focus: parentheses.
*/

if (typeof RegExp.escape === "function") {
    console.log(new RegExp(RegExp.escape("(x)")).test("(x)"));
} else {
    console.log("SKIP: RegExp escape is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: RegExp escape is not supported by this runtime
*/
