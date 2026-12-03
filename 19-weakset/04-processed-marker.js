/*
Program: 04 — mark processed objects
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: WeakSet
Concept: mark processed objects
What you will learn:
How to use WeakSet for this specific use case.
*/

const processed=new WeakSet(); const task={}; processed.add(task); console.log(processed.has(task));

/*
Expected Output:

true
*/
