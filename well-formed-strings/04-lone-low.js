/*
Program: 04 - lone low
Difficulty: Medium
Feature: Well Formed Unicode Strings
Edition: ES2024
Concept: lone low
What you will learn:
Detect lone surrogates and replace them with the Unicode replacement character. Focus: lone low.
*/

if (
    typeof String.prototype.isWellFormed === "function" &&
    typeof String.prototype.toWellFormed === "function"
) {
    console.log("\udfff".isWellFormed());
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
