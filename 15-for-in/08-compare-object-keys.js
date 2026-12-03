/*
Program: 08 — for-in over own plain object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: for...in
Concept: for-in over own plain object
What you will learn:
How to use for...in for this specific use case.
*/

const obj={x:10,y:20};
const keys=[];
for(const k in obj) keys.push(k);
console.log(keys.join(","));

/*
Expected Output:

x,y
*/
