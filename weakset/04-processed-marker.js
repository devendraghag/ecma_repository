/*
Program: 04 — mark processed objects
Difficulty: Medium
Feature: WeakSet
Concept: mark processed objects
What you will learn:
How to use WeakSet for this specific use case.
*/

const processed = new WeakSet();
const task = {};
processed.add(task);
console.log(processed.has(task));

/*
Expected Output:

true
*/
