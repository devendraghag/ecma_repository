/*
Program: 08 — non-iterable concept
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: WeakMap
Concept: non-iterable concept
What you will learn:
How to use WeakMap for this specific use case.
*/

const wm=new WeakMap(); const obj={}; wm.set(obj,"x"); console.log(typeof wm[Symbol.iterator]);

/*
Expected Output:

undefined
*/
