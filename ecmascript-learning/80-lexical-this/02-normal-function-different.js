/*
Program: 02 — normal function has its own this rules
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Lexical this
Concept: normal function has its own this rules
What you will learn:
How to use Lexical this for this use case.
*/

const obj={value:7,read(){function f(){return this?.value;} return f();}}; console.log(obj.read());

/*
Expected Output:

undefined
*/
