/*
Program: 09 - safe ownership
Difficulty: Hard
Feature: Function call
Edition: ES3
Concept: safe ownership
What you will learn:
Invoke a normal function with an explicit receiver and individual arguments. Focus: safe ownership.
*/

const obj = { hasOwnProperty: false, id: 1 };
console.log(Object.prototype.hasOwnProperty.call(obj, "id"));
/*
Expected Output:

true
*/
