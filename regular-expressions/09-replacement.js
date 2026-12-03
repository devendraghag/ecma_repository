/*
Program: 09 - replacement
Difficulty: Hard
Feature: Regular Expressions
Edition: ES3
Concept: replacement
What you will learn:
Use matching, groups, assertions, quantifiers, flags, and stateful global searches. Focus: replacement.
*/

console.log("Asha Ghag".replace(/(\w+) (\w+)/, "$2, $1"));
/*
Expected Output:

Ghag, Asha
*/
