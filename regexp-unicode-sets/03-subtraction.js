/*
Program: 03 - subtraction
Difficulty: Easy
Feature: RegExp Unicode Sets
Edition: ES2024
Concept: subtraction
What you will learn:
Use the v flag for Unicode set intersection, subtraction, and string properties. Focus: subtraction.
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
    console.log(new RegExp("^[[a-z]--[aeiou]]+$", "v").test("bcdf"));
} else {
    console.log("SKIP: RegExp Unicode Sets is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: RegExp Unicode Sets is not supported by this runtime
*/
