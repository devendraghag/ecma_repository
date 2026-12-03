/*
Program: 10 - validation workflow
Difficulty: Real-world / Interview
Feature: Regular Expression Pattern Edge Cases
Edition: ES3+
Concept: validation workflow
What you will learn:
Use ordinary RegExp matching examples for negative lookahead, lazy quantifiers, backreferences, and the standard match/search methods. Focus: validation workflow.
*/

const code = "AB-123";
console.log(/^[A-Z]{2}-\d{3}$/.test(code));
/*
Expected Output:

true
*/
