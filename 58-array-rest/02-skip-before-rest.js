/*
Program: 02 — skip then rest
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array Rest
Concept: skip then rest
What you will learn:
How to use Array Rest for this use case.
*/

const [first,,...rest]=[1,2,3,4]; console.log(first,rest.join(","));

/*
Expected Output:

1 3,4
*/
