/*
Program: 03 - AggregateError
Difficulty: Easy
Feature: Error isError
Edition: ES2026
Concept: AggregateError
What you will learn:
Identify actual Error instances by their internal error identity rather than prototype imitation. Focus: AggregateError.
*/

if (typeof Error.isError === "function") {
    console.log(Error.isError(new AggregateError([])));
} else {
    console.log("SKIP: Error isError is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Error isError is not supported by this runtime
*/
