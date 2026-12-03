/*
Program: 07 — non-iterable
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: WeakSet
Concept: non-iterable
What you will learn:
How to use WeakSet for this specific use case.
*/

const ws=new WeakSet(); console.log(typeof ws[Symbol.iterator]);

/*
Expected Output:

undefined
*/
