/*
Program: 05 - SyntaxError
Difficulty: Medium
Feature: Built-in Error Types
Edition: ES3+
Concept: SyntaxError
What you will learn:
Distinguish syntax, type, reference, range, URI, eval, and aggregate failures. Focus: SyntaxError.
*/

try {
    JSON.parse("bad");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

SyntaxError
*/
