/*
Program: 01 — unique values
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Set
Concept: unique values
What you will learn:
How to use Set for this specific use case.
*/

const set=new Set([1,2,2,3]); console.log([...set].join(","));

/*
Expected Output:

1,2,3
*/
