/*
Program: 06 — no size property
Difficulty: Medium
Feature: WeakSet
Concept: no size property
What you will learn:
How to use WeakSet for this specific use case.
*/

const ws = new WeakSet();
ws.add({});
console.log(ws.size);

/*
Expected Output:

undefined
*/
