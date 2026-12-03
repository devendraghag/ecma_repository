/*
Program: 04 — filter object entries
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object.fromEntries()
Concept: filter object entries
What you will learn:
How to use Object.fromEntries() for this specific use case.
*/

const source={a:1,b:2,c:3}; const obj=Object.fromEntries(Object.entries(source).filter(([,v])=>v>1)); console.log(Object.keys(obj).join(","));

/*
Expected Output:

b,c
*/
