/*
Program: 03 - error cleanup
Difficulty: Easy
Feature: Try Catch Finally
Edition: ES3
Concept: error cleanup
What you will learn:
Handle synchronous errors and cleanup on success, failure, or return. Focus: error cleanup.
*/

try {
    throw new Error("failed");
} catch (e) {
    console.log(e.message);
} finally {
    console.log("cleanup");
}
/*
Expected Output:

failed
cleanup
*/
