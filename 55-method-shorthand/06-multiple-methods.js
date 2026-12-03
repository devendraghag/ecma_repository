/*
Program: 06 — multiple concise methods
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Method Shorthand
Concept: multiple concise methods
What you will learn:
How to use Method Shorthand for this use case.
*/

const counter={value:0,inc(){this.value++;},read(){return this.value;}}; counter.inc(); console.log(counter.read());

/*
Expected Output:

1
*/
