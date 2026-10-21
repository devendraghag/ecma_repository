/*
Program: 04 - return cleanup
Difficulty: Medium
Feature: Try Catch Finally
Edition: ES3
Concept: return cleanup
What you will learn:
Handle synchronous errors and cleanup on success, failure, or return. Focus: return cleanup.
*/

function read() {
    try {
        return 7;
    } finally {
        console.log("cleanup");
    }
}
console.log(read());
/*
Expected Output:

cleanup
7
*/
