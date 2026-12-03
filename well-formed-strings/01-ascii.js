/*
Program: 01 - ASCII
Difficulty: Easy
Feature: Well Formed Unicode Strings
Edition: ES2024
Concept: ASCII
What you will learn:
Detect lone surrogates and replace them with the Unicode replacement character. Focus: ASCII.
*/

if (
    typeof String.prototype.isWellFormed === "function" &&
    typeof String.prototype.toWellFormed === "function"
) {
    console.log("hello".isWellFormed());
} else {
    console.log(
        "SKIP: Well Formed Unicode Strings is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Well Formed Unicode Strings is not supported by this runtime
*/
