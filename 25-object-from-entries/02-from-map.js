/*
Program: 02 — Map to object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object.fromEntries()
Concept: Map to object
What you will learn:
How to use Object.fromEntries() for this specific use case.
*/

const obj=Object.fromEntries(new Map([["x",10],["y",20]])); console.log(obj.y);

/*
Expected Output:

20
*/
