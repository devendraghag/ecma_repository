/*
Program: 04 — filter inherited properties
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: for...in
Concept: filter inherited properties
What you will learn:
How to use for...in for this specific use case.
*/

const parent={inherited:1};
const child=Object.create(parent); child.own=2;
for(const key in child){ if(Object.hasOwn(child,key)) console.log(key); }

/*
Expected Output:

own
*/
