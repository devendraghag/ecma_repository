/*
Program: 04 - vowel excluded
Difficulty: Medium
Feature: RegExp Unicode Sets
Edition: ES2024
Concept: vowel excluded
What you will learn:
Use the v flag for Unicode set intersection, subtraction, and string properties. Focus: vowel excluded.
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
    console.log(new RegExp("^[[a-z]--[aeiou]]+$", "v").test("cat"));
} else {
    console.log("SKIP: RegExp Unicode Sets is not supported by this runtime");
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: RegExp Unicode Sets is not supported by this runtime
*/
