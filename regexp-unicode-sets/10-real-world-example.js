/*
Program: 10 - ASCII username
Difficulty: Real-world / Interview
Feature: RegExp Unicode Sets
Edition: ES2024
Concept: ASCII username
What you will learn:
Use the v flag for Unicode set intersection, subtraction, and string properties. Focus: ASCII username.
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
    const p = new RegExp("^[\\p{ASCII}&&\\p{Letter}]+$", "v");
    console.log(p.test("Asha"), p.test("Asha42"));
} else {
    console.log("SKIP: RegExp Unicode Sets is not supported by this runtime");
}
/*
Expected Output (when supported):

true false

Unsupported runtime output:
SKIP: RegExp Unicode Sets is not supported by this runtime
*/
