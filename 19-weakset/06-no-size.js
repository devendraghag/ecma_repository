/*
Program: 06 — no size property
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: WeakSet
Concept: no size property
What you will learn:
How to use WeakSet for this specific use case.
*/

const ws=new WeakSet(); ws.add({}); console.log(ws.size);

/*
Expected Output:

undefined
*/
