/*
Program: 03 — find object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.find()
Concept: find object
What you will learn:
How to use Array.find() for this specific use case.
*/

const users=[{id:1,name:"A"},{id:2,name:"B"}]; console.log(users.find(u=>u.id===2).name);

/*
Expected Output:

B
*/
