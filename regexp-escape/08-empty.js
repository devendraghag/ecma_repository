/*
Program: 08 - empty
Difficulty: Hard
Feature: RegExp escape
Edition: ES2025
Concept: empty
What you will learn:
Escape dynamic literal text before embedding it into a regex source. Focus: empty.
*/

if (typeof RegExp.escape === "function") {
    console.log(RegExp.escape("").length);
} else {
    console.log("SKIP: RegExp escape is not supported by this runtime");
}
/*
Expected Output (when supported):

0

Unsupported runtime output:
SKIP: RegExp escape is not supported by this runtime
*/
