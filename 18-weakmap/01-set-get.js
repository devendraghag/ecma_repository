/*
Program: 01 — set/get object key
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: WeakMap
Concept: set/get object key
What you will learn:
How to use WeakMap for this specific use case.
*/

const wm=new WeakMap(); const obj={}; wm.set(obj,"meta"); console.log(wm.get(obj));

/*
Expected Output:

meta
*/
