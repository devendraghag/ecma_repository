/*
Program: 03 — object identity
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: WeakSet
Concept: object identity
What you will learn:
How to use WeakSet for this specific use case.
*/

const ws=new WeakSet(); const a={id:1},b={id:1}; ws.add(a); console.log(ws.has(b));

/*
Expected Output:

false
*/
