/*
Program: 07 — spread consumes iterable
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Iterators
Concept: spread consumes iterable
What you will learn:
How to use Iterators for this specific use case.
*/

const iterable={*[Symbol.iterator](){yield "A";yield "B";}}; console.log([...iterable].join(","));

/*
Expected Output:

A,B
*/
