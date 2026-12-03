/*
Program: 07 - unchanged valid
Difficulty: Hard
Feature: Well Formed Unicode Strings
Edition: ES2024
Concept: unchanged valid
What you will learn:
Detect lone surrogates and replace them with the Unicode replacement character. Focus: unchanged valid.
*/

if (
    typeof String.prototype.isWellFormed === "function" &&
    typeof String.prototype.toWellFormed === "function"
) {
    console.log("😀".toWellFormed() === "😀");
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
