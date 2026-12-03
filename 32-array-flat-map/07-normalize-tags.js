/*
Program: 07 — normalize optional arrays
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Array.flatMap()
Concept: normalize optional arrays
What you will learn:
How to use Array.flatMap() for this use case.
*/

const users=[{tags:["a"]},{tags:[]},{tags:["b","c"]}]; console.log(users.flatMap(u=>u.tags).join(","));

/*
Expected Output:

a,b,c
*/
