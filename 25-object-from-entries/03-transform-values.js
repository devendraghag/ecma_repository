/*
Program: 03 — transform values
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object.fromEntries()
Concept: transform values
What you will learn:
How to use Object.fromEntries() for this specific use case.
*/

const obj=Object.fromEntries([["a",1],["b",2]].map(([k,v])=>[k,v*10])); console.log(obj.b);

/*
Expected Output:

20
*/
