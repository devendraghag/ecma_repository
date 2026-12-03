/*
Program: 09 — deeper mixed destructuring
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Nested Destructuring
Concept: deeper mixed destructuring
What you will learn:
How to use Nested Destructuring for this use case.
*/

const data={groups:[{members:[{name:"A"}]}]}; const {groups:[{members:[{name}]}]}=data; console.log(name);

/*
Expected Output:

A
*/
