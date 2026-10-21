/*
Program: 07 - leading letter
Difficulty: Hard
Feature: RegExp escape
Edition: ES2025
Concept: leading letter
What you will learn:
Escape dynamic literal text before embedding it into a regex source. Focus: leading letter.
*/

if (typeof RegExp.escape === "function") {
    console.log(RegExp.escape("foo").startsWith("\\x66"));
} else {
    console.log("SKIP: RegExp escape is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: RegExp escape is not supported by this runtime
*/
