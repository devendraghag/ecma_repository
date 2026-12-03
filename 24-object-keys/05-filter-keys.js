/*
Program: 05 — filter keys
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object.keys()
Concept: filter keys
What you will learn:
How to use Object.keys() for this specific use case.
*/

const obj={a:1,b:2,c:3}; console.log(Object.keys(obj).filter(k=>obj[k]>1).join(","));

/*
Expected Output:

b,c
*/
