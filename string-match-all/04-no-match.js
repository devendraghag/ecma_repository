/*
Program: 04 - no match
Difficulty: Medium
Feature: String matchAll
Edition: ES2020
Concept: no match
What you will learn:
Iterate all regex matches with capture groups without manually managing lastIndex. Focus: no match.
*/

console.log([..."abc".matchAll(/z/g)].length);
/*
Expected Output:

0
*/
