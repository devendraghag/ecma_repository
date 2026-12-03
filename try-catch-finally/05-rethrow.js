/*
Program: 05 - rethrow
Difficulty: Medium
Feature: Try Catch Finally
Edition: ES3
Concept: rethrow
What you will learn:
Handle synchronous errors and cleanup on success, failure, or return. Focus: rethrow.
*/

try {
    try {
        throw new TypeError("bad");
    } catch (e) {
        throw e;
    }
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
