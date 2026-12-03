/*
Program: 02 — access values
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: for...in
Concept: access values
What you will learn:
How to use for...in for this specific use case.
*/

const obj={a:1,b:2};
for(const key in obj) console.log(`${key}:${obj[key]}`);

/*
Expected Output:

a:1
b:2
*/
