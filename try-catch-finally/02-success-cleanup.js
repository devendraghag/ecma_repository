/*
Program: 02 - success cleanup
Difficulty: Easy
Feature: Try Catch Finally
Edition: ES3
Concept: success cleanup
What you will learn:
Handle synchronous errors and cleanup on success, failure, or return. Focus: success cleanup.
*/

try {
    console.log("work");
} finally {
    console.log("cleanup");
}
/*
Expected Output:

work
cleanup
*/
