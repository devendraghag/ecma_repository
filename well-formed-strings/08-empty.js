/*
Program: 08 - empty
Difficulty: Hard
Feature: Well Formed Unicode Strings
Edition: ES2024
Concept: empty
What you will learn:
Detect lone surrogates and replace them with the Unicode replacement character. Focus: empty.
*/

if (
    typeof String.prototype.isWellFormed === "function" &&
    typeof String.prototype.toWellFormed === "function"
) {
    console.log("".isWellFormed(), "".toWellFormed().length);
} else {
    console.log(
        "SKIP: Well Formed Unicode Strings is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

true 0

Unsupported runtime output:
SKIP: Well Formed Unicode Strings is not supported by this runtime
*/
