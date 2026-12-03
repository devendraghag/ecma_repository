/*
Program: 04 — required keys
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object.keys()
Concept: required keys
What you will learn:
How to use Object.keys() for this specific use case.
*/

const user={id:1,name:"A"}; const required=["id","name"]; console.log(required.every(k=>Object.keys(user).includes(k)));

/*
Expected Output:

true
*/
