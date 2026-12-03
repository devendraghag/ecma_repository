/*
Program: 07 — normal method should own this
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Lexical this
Concept: normal method should own this
What you will learn:
How to use Lexical this for this use case.
*/

const obj={value:9,read(){return this.value;}}; console.log(obj.read());

/*
Expected Output:

9
*/
