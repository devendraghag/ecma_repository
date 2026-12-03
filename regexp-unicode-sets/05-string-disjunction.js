/*
Program: 05 - string disjunction
Difficulty: Medium
Feature: RegExp Unicode Sets
Edition: ES2024
Concept: string disjunction
What you will learn:
Use the v flag for Unicode set intersection, subtraction, and string properties. Focus: string disjunction.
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
    console.log(new RegExp("^[\\q{ab|cd}]$", "v").test("ab"));
} else {
    console.log("SKIP: RegExp Unicode Sets is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: RegExp Unicode Sets is not supported by this runtime
*/
