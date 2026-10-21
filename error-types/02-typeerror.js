/*
Program: 02 - TypeError
Difficulty: Easy
Feature: Built-in Error Types
Edition: ES3+
Concept: TypeError
What you will learn:
Distinguish syntax, type, reference, range, URI, eval, and aggregate failures. Focus: TypeError.
*/

try {
    null.value;
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
