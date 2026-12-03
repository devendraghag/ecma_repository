/*
Program: 07 - emoji sequence
Difficulty: Hard
Feature: RegExp Unicode Sets
Edition: ES2024
Concept: emoji sequence
What you will learn:
Use the v flag for Unicode set intersection, subtraction, and string properties. Focus: emoji sequence.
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
    console.log(new RegExp("^\\p{RGI_Emoji}$", "v").test("😀"));
} else {
    console.log("SKIP: RegExp Unicode Sets is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: RegExp Unicode Sets is not supported by this runtime
*/
