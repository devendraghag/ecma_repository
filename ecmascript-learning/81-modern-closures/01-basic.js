/*
Program: 01 — inner function accesses outer variable
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Closures with Modern ES Syntax
Concept: inner function accesses outer variable
What you will learn:
How to use Closures with Modern ES Syntax for this use case.
*/

function outer(){const x=5; return ()=>x;} console.log(outer()());

/*
Expected Output:

5
*/
