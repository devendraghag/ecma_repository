/*
Program: 03 — build object from locals
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object Property Shorthand
Concept: build object from locals
What you will learn:
How to use Object Property Shorthand for this use case.
*/

function build(id,total){return {id,total};} console.log(JSON.stringify(build(1,500)));

/*
Expected Output:

{"id":1,"total":500}
*/
