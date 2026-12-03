/*
Program: 02 — merge objects
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object Spread
Concept: merge objects
What you will learn:
How to use Object Spread for this use case.
*/

const obj={...{a:1},...{b:2}}; console.log(obj.a+obj.b);

/*
Expected Output:

3
*/
