/*
Program: 01 — add/has object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: WeakSet
Concept: add/has object
What you will learn:
How to use WeakSet for this specific use case.
*/

const ws=new WeakSet(); const obj={}; ws.add(obj); console.log(ws.has(obj));

/*
Expected Output:

true
*/