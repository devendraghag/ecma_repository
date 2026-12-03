/*
Program: 03 — iterate own keys
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object.keys()
Concept: iterate own keys
What you will learn:
How to use Object.keys() for this specific use case.
*/

const obj={a:1,b:2}; Object.keys(obj).forEach(k=>console.log(`${k}:${obj[k]}`));

/*
Expected Output:

a:1
b:2
*/
