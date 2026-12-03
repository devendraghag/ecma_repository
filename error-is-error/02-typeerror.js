/*
Program: 02 - TypeError
Difficulty: Easy
Feature: Error isError
Edition: ES2026
Concept: TypeError
What you will learn:
Identify actual Error instances by their internal error identity rather than prototype imitation. Focus: TypeError.
*/

if (typeof Error.isError === "function") {
    console.log(Error.isError(new TypeError("bad")));
} else {
    console.log("SKIP: Error isError is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Error isError is not supported by this runtime
*/
