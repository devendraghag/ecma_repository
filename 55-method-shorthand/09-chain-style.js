/*
Program: 09 — methods working together
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Method Shorthand
Concept: methods working together
What you will learn:
How to use Method Shorthand for this use case.
*/

const calc={double(n){return n*2;},quad(n){return this.double(this.double(n));}}; console.log(calc.quad(3));

/*
Expected Output:

12
*/
