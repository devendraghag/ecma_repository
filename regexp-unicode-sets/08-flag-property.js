/*
Program: 08 - flag property
Difficulty: Hard
Feature: RegExp Unicode Sets
Edition: ES2024
Concept: flag property
What you will learn:
Use the v flag for Unicode set intersection, subtraction, and string properties. Focus: flag property.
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
    console.log(new RegExp("a", "v").unicodeSets);
} else {
    console.log("SKIP: RegExp Unicode Sets is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: RegExp Unicode Sets is not supported by this runtime
*/
