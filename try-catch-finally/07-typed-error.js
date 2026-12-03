/*
Program: 07 - typed error
Difficulty: Hard
Feature: Try Catch Finally
Edition: ES3
Concept: typed error
What you will learn:
Handle synchronous errors and cleanup on success, failure, or return. Focus: typed error.
*/

try {
    JSON.parse("invalid");
} catch (e) {
    console.log(e instanceof SyntaxError);
}
/*
Expected Output:

true
*/
