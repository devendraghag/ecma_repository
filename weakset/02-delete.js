/*
Program: 02 — delete object
Difficulty: Easy
Feature: WeakSet
Concept: delete object
What you will learn:
How to use WeakSet for this specific use case.
*/

const ws = new WeakSet();
const obj = {};
ws.add(obj);
ws.delete(obj);
console.log(ws.has(obj));

/*
Expected Output:

false
*/
