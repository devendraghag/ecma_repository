/*
Program: 05 — sort objects
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.toSorted()
Concept: sort objects
What you will learn:
How to use Array.toSorted() for this use case.
*/

const users=[{age:30},{age:20}]; console.log(users.toSorted((a,b)=>a.age-b.age).map(x=>x.age).join(","));

/*
Expected Output:

20,30
*/
