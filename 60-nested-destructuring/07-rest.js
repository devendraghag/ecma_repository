/*
Program: 07 — nested with rest
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Nested Destructuring
Concept: nested with rest
What you will learn:
How to use Nested Destructuring for this use case.
*/

const data={user:{id:1,name:"A",role:"USER"}}; const {user:{id,...rest}}=data; console.log(id,rest.role);

/*
Expected Output:

1 USER
*/
