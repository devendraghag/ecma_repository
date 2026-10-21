/*
Program: 03 - lone high
Difficulty: Easy
Feature: Well Formed Unicode Strings
Edition: ES2024
Concept: lone high
What you will learn:
Detect lone surrogates and replace them with the Unicode replacement character. Focus: lone high.
*/

if (
    typeof String.prototype.isWellFormed === "function" &&
    typeof String.prototype.toWellFormed === "function"
) {
    console.log("\ud800".isWellFormed());
} else {
    console.log(
        "SKIP: Well Formed Unicode Strings is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: Well Formed Unicode Strings is not supported by this runtime
*/
