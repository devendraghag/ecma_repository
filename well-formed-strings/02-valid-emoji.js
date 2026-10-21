/*
Program: 02 - valid emoji
Difficulty: Easy
Feature: Well Formed Unicode Strings
Edition: ES2024
Concept: valid emoji
What you will learn:
Detect lone surrogates and replace them with the Unicode replacement character. Focus: valid emoji.
*/

if (
    typeof String.prototype.isWellFormed === "function" &&
    typeof String.prototype.toWellFormed === "function"
) {
    console.log("😀".isWellFormed());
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
