/*
Program: 01 — entries to object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object.fromEntries()
Concept: entries to object
What you will learn:
How to use Object.fromEntries() for this specific use case.
*/

console.log(JSON.stringify(Object.fromEntries([["a",1],["b",2]])));

/*
Expected Output:

{"a":1,"b":2}
*/
