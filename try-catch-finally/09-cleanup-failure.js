/*
Program: 09 - cleanup failure
Difficulty: Hard
Feature: Try Catch Finally
Edition: ES3
Concept: cleanup failure
What you will learn:
Handle synchronous errors and cleanup on success, failure, or return. Focus: cleanup failure.
*/

try {
    try {
        throw new Error("work");
    } finally {
        throw new Error("cleanup");
    }
} catch (e) {
    console.log(e.message);
}
/*
Expected Output:

cleanup
*/
