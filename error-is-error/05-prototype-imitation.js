/*
Program: 05 - prototype imitation
Difficulty: Medium
Feature: Error isError
Edition: ES2026
Concept: prototype imitation
What you will learn:
Identify actual Error instances by their internal error identity rather than prototype imitation. Focus: prototype imitation.
*/

if (typeof Error.isError === "function") {
    console.log(Error.isError(Object.create(Error.prototype)));
} else {
    console.log("SKIP: Error isError is not supported by this runtime");
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: Error isError is not supported by this runtime
*/
