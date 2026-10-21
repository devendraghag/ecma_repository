/*
Program: 04 - plain object
Difficulty: Medium
Feature: Error isError
Edition: ES2026
Concept: plain object
What you will learn:
Identify actual Error instances by their internal error identity rather than prototype imitation. Focus: plain object.
*/

if (typeof Error.isError === "function") {
    console.log(Error.isError({ name: "Error", message: "bad" }));
} else {
    console.log("SKIP: Error isError is not supported by this runtime");
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: Error isError is not supported by this runtime
*/
