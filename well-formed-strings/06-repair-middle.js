/*
Program: 06 - repair middle
Difficulty: Medium
Feature: Well Formed Unicode Strings
Edition: ES2024
Concept: repair middle
What you will learn:
Detect lone surrogates and replace them with the Unicode replacement character. Focus: repair middle.
*/

if (
    typeof String.prototype.isWellFormed === "function" &&
    typeof String.prototype.toWellFormed === "function"
) {
    console.log("A\ud800B".toWellFormed());
} else {
    console.log(
        "SKIP: Well Formed Unicode Strings is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

A�B

Unsupported runtime output:
SKIP: Well Formed Unicode Strings is not supported by this runtime
*/
