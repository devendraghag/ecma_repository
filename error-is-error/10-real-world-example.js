/*
Program: 10 - normalize failure
Difficulty: Real-world / Interview
Feature: Error isError
Edition: ES2026
Concept: normalize failure
What you will learn:
Identify actual Error instances by their internal error identity rather than prototype imitation. Focus: normalize failure.
*/

if (typeof Error.isError === "function") {
    const failure = new Error("offline");
    console.log(Error.isError(failure) ? failure.message : String(failure));
} else {
    console.log("SKIP: Error isError is not supported by this runtime");
}
/*
Expected Output (when supported):

offline

Unsupported runtime output:
SKIP: Error isError is not supported by this runtime
*/
