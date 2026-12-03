/*
Program: 09 — arrow can avoid manual bind in callback
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Lexical this
Concept: arrow can avoid manual bind in callback
What you will learn:
How to use Lexical this for this use case.
*/

const obj={value:4,run(){return [1].map(()=>this.value)[0];}}; console.log(obj.run());

/*
Expected Output:

4
*/
