/*
Program: 08 - subclass
Difficulty: Hard
Feature: Error isError
Edition: ES2026
Concept: subclass
What you will learn:
Identify actual Error instances by their internal error identity rather than prototype imitation. Focus: subclass.
*/

if (typeof Error.isError === "function") {
    class ValidationError extends Error {}
    console.log(Error.isError(new ValidationError()));
} else {
    console.log("SKIP: Error isError is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Error isError is not supported by this runtime
*/
