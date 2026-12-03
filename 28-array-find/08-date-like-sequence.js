/*
Program: 08 — search latest ordered data by first condition
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.find()
Concept: search latest ordered data by first condition
What you will learn:
How to use Array.find() for this specific use case.
*/

const events=[{type:"A"},{type:"B"},{type:"A"}]; console.log(events.find(e=>e.type==="A")===events[0]);

/*
Expected Output:

true
*/
