/*
Program: 03 — string iterator
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Iterators
Concept: string iterator
What you will learn:
How to use Iterators for this specific use case.
*/

const it="AB"[Symbol.iterator](); console.log(it.next().value,it.next().value);

/*
Expected Output:

A B
*/
