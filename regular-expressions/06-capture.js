/*
Program: 06 - capture
Difficulty: Medium
Feature: Regular Expressions
Edition: ES3
Concept: capture
What you will learn:
Use matching, groups, assertions, quantifiers, flags, and stateful global searches. Focus: capture.
*/

const m = /(ORD)-(\d+)/.exec("ORD-42");
console.log(m[1], m[2]);
/*
Expected Output:

ORD 42
*/
