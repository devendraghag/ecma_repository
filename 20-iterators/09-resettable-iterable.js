/*
Program: 09 — new iterator per iteration
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Iterators
Concept: new iterator per iteration
What you will learn:
How to use Iterators for this specific use case.
*/

const values={*[Symbol.iterator](){yield 1;yield 2;}}; console.log([...values].join(""),[...values].join(""));

/*
Expected Output:

12 12
*/
