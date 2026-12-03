/*
Program: 02 — retained mutable state
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Closures with Modern ES Syntax
Concept: retained mutable state
What you will learn:
How to use Closures with Modern ES Syntax for this use case.
*/

function counter(){let n=0; return ()=>++n;} const c=counter(); console.log(c(),c());

/*
Expected Output:

1 2
*/
