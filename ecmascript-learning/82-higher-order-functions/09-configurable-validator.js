/*
Program: 09 — inject validation rule
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Higher-Order Functions
Concept: inject validation rule
What you will learn:
How to use Higher-Order Functions for this use case.
*/

const validate=(value,rule)=>rule(value); console.log(validate("abc",x=>x.length>=3));

/*
Expected Output:

true
*/
