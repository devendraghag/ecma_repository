/*
Program: 05 — rest in parameter destructuring
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object Rest
Concept: rest in parameter destructuring
What you will learn:
How to use Object Rest for this use case.
*/

function show({id,...rest}){console.log(id,Object.keys(rest).join(","));} show({id:1,a:2,b:3});

/*
Expected Output:

1 a,b
*/
