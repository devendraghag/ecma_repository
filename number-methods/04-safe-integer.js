/*
Program: 04 - safe integer
Difficulty: Medium
Feature: Number Methods
Edition: ES2015
Concept: safe integer
What you will learn:
Use noncoercive numeric predicates and Number parsing aliases. Focus: safe integer.
*/

console.log(
    Number.isSafeInteger(9007199254740991),
    Number.isSafeInteger(9007199254740992)
);
/*
Expected Output:

true false
*/
