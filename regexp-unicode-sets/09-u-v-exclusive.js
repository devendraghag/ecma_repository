/*
Program: 09 - u v exclusive
Difficulty: Hard
Feature: RegExp Unicode Sets
Edition: ES2024
Concept: u v exclusive
What you will learn:
Use the v flag for Unicode set intersection, subtraction, and string properties. Focus: u v exclusive.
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
    try {
        new RegExp("a", "uv");
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log("SKIP: RegExp Unicode Sets is not supported by this runtime");
}
/*
Expected Output (when supported):

SyntaxError

Unsupported runtime output:
SKIP: RegExp Unicode Sets is not supported by this runtime
*/
