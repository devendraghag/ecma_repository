/*
Program: 09 - original unchanged
Difficulty: Hard
Feature: Well Formed Unicode Strings
Edition: ES2024
Concept: original unchanged
What you will learn:
Detect lone surrogates and replace them with the Unicode replacement character. Focus: original unchanged.
*/

if (
    typeof String.prototype.isWellFormed === "function" &&
    typeof String.prototype.toWellFormed === "function"
) {
    const s = "\ud800";
    s.toWellFormed();
    console.log(s.isWellFormed());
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
