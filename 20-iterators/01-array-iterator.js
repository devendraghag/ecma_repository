/*
Program: 01 — array iterator
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Iterators
Concept: array iterator
What you will learn:
How to use Iterators for this specific use case.
*/

const it=[10,20][Symbol.iterator](); console.log(it.next().value);

/*
Expected Output:

10
*/
