/*
Program: 02 — has object key
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: WeakMap
Concept: has object key
What you will learn:
How to use WeakMap for this specific use case.
*/

const wm=new WeakMap(); const obj={}; wm.set(obj,1); console.log(wm.has(obj));

/*
Expected Output:

true
*/
