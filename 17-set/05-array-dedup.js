/*
Program: 05 — remove duplicates
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Set
Concept: remove duplicates
What you will learn:
How to use Set for this specific use case.
*/

const unique=[...new Set([1,1,2,3,3])]; console.log(unique.join(","));

/*
Expected Output:

1,2,3
*/
