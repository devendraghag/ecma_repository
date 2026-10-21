/*
Program: 06 - string miss
Difficulty: Medium
Feature: RegExp Unicode Sets
Edition: ES2024
Concept: string miss
What you will learn:
Use the v flag for Unicode set intersection, subtraction, and string properties. Focus: string miss.
*/

if (
    (() => {
        try {
            new RegExp("a", "v");
            return true;
        } catch {
            return false;
        }
    })()
) {
    console.log(new RegExp("^[\\q{ab|cd}]$", "v").test("a"));
} else {
    console.log("SKIP: RegExp Unicode Sets is not supported by this runtime");
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: RegExp Unicode Sets is not supported by this runtime
*/
