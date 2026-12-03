/*
Program: 03 - ReferenceError
Difficulty: Easy
Feature: Built-in Error Types
Edition: ES3+
Concept: ReferenceError
What you will learn:
Distinguish syntax, type, reference, range, URI, eval, and aggregate failures. Focus: ReferenceError.
*/

try {
    console.log(courseAbsentBinding);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

ReferenceError
*/
