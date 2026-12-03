/*
Program: 07 - lookahead
Difficulty: Hard
Feature: Regular Expressions
Edition: ES3
Concept: lookahead
What you will learn:
Use matching, groups, assertions, quantifiers, flags, and stateful global searches. Focus: lookahead.
*/

console.log(/\d+(?=px)/.exec("20px")[0]);
/*
Expected Output:

20
*/
