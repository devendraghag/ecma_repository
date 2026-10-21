/*
Program: 05 - repair high
Difficulty: Medium
Feature: Well Formed Unicode Strings
Edition: ES2024
Concept: repair high
What you will learn:
Detect lone surrogates and replace them with the Unicode replacement character. Focus: repair high.
*/

if (
    typeof String.prototype.isWellFormed === "function" &&
    typeof String.prototype.toWellFormed === "function"
) {
    console.log("\ud800".toWellFormed());
} else {
    console.log(
        "SKIP: Well Formed Unicode Strings is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

�

Unsupported runtime output:
SKIP: Well Formed Unicode Strings is not supported by this runtime
*/
