/*
Program: 01 - intersection
Difficulty: Easy
Feature: RegExp Unicode Sets
Edition: ES2024
Concept: intersection
What you will learn:
Use the v flag for Unicode set intersection, subtraction, and string properties. Focus: intersection.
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
    console.log(new RegExp("^[\\p{ASCII}&&\\p{Letter}]+$", "v").test("ABC"));
} else {
    console.log("SKIP: RegExp Unicode Sets is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: RegExp Unicode Sets is not supported by this runtime
*/
