/*
Program: 02 - intersection excludes
Difficulty: Easy
Feature: RegExp Unicode Sets
Edition: ES2024
Concept: intersection excludes
What you will learn:
Use the v flag for Unicode set intersection, subtraction, and string properties. Focus: intersection excludes.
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
    console.log(new RegExp("^[\\p{ASCII}&&\\p{Letter}]+$", "v").test("é"));
} else {
    console.log("SKIP: RegExp Unicode Sets is not supported by this runtime");
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: RegExp Unicode Sets is not supported by this runtime
*/
