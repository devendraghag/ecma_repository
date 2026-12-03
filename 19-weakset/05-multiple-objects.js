/*
Program: 05 — track multiple objects
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: WeakSet
Concept: track multiple objects
What you will learn:
How to use WeakSet for this specific use case.
*/

const ws=new WeakSet(); const a={},b={}; ws.add(a); ws.add(b); console.log(ws.has(a)&&ws.has(b));

/*
Expected Output:

true
*/
