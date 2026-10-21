/*
Program: 06 - null
Difficulty: Medium
Feature: Error isError
Edition: ES2026
Concept: null
What you will learn:
Identify actual Error instances by their internal error identity rather than prototype imitation. Focus: null.
*/

if (typeof Error.isError === "function") {
    console.log(Error.isError(null));
} else {
    console.log("SKIP: Error isError is not supported by this runtime");
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: Error isError is not supported by this runtime
*/
