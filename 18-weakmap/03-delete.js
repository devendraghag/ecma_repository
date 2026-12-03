/*
Program: 03 — delete metadata
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: WeakMap
Concept: delete metadata
What you will learn:
How to use WeakMap for this specific use case.
*/

const wm=new WeakMap(); const obj={}; wm.set(obj,1); wm.delete(obj); console.log(wm.has(obj));

/*
Expected Output:

false
*/
