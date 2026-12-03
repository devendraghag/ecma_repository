/*
Program: 08 — method this vs arrow property
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Method Shorthand
Concept: method this vs arrow property
What you will learn:
How to use Method Shorthand for this use case.
*/

const obj={value:7,read(){return this.value;}}; console.log(obj.read());

/*
Expected Output:

7
*/
