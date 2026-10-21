/*
Program: 04 - RangeError
Difficulty: Medium
Feature: Built-in Error Types
Edition: ES3+
Concept: RangeError
What you will learn:
Distinguish syntax, type, reference, range, URI, eval, and aggregate failures. Focus: RangeError.
*/

try {
    new Array(-1);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

RangeError
*/
