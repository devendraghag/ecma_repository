/*
Program: 07 — predicate callback
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Arrow Functions
Concept: predicate callback
What you will learn:
How to use Arrow Functions for this specific use case.
*/

const evens = [1, 2, 3, 4].filter(n => n % 2 === 0);
console.log(evens.join(","));

/*
Expected Output:

2,4
*/
