/*
Program: 10 - URI input
Difficulty: Real-world / Interview
Feature: Well Formed Unicode Strings
Edition: ES2024
Concept: URI input
What you will learn:
Detect lone surrogates and replace them with the Unicode replacement character. Focus: URI input.
*/

if (
    typeof String.prototype.isWellFormed === "function" &&
    typeof String.prototype.toWellFormed === "function"
) {
    console.log(encodeURIComponent("\ud800".toWellFormed()));
} else {
    console.log(
        "SKIP: Well Formed Unicode Strings is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

%EF%BF%BD

Unsupported runtime output:
SKIP: Well Formed Unicode Strings is not supported by this runtime
*/
