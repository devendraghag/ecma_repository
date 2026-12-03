/*
Program: 08 — default first with rest
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array Rest
Concept: default first with rest
What you will learn:
How to use Array Rest for this use case.
*/

const [first=0,...rest]=[]; console.log(first,rest.length);

/*
Expected Output:

0 0
*/
