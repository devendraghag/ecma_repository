/*
Program: 01 - catch
Difficulty: Easy
Feature: Try Catch Finally
Edition: ES3
Concept: catch
What you will learn:
Handle synchronous errors and cleanup on success, failure, or return. Focus: catch.
*/

try {
    throw new Error("failed");
} catch (e) {
    console.log(e.message);
}
/*
Expected Output:

failed
*/
