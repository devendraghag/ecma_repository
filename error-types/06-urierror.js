/*
Program: 06 - URIError
Difficulty: Medium
Feature: Built-in Error Types
Edition: ES3+
Concept: URIError
What you will learn:
Distinguish syntax, type, reference, range, URI, eval, and aggregate failures. Focus: URIError.
*/

try {
    decodeURIComponent("%ZZ");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

URIError
*/
