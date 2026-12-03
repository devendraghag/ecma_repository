/*
Program: 08 — detached normal method loses receiver
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Lexical this
Concept: detached normal method loses receiver
What you will learn:
How to use Lexical this for this use case.
*/

const obj={value:9,read(){return this?.value;}}; const fn=obj.read; console.log(fn());

/*
Expected Output:

undefined
*/
