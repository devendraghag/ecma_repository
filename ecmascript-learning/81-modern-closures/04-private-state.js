/*
Program: 04 — private state through closure
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Closures with Modern ES Syntax
Concept: private state through closure
What you will learn:
How to use Closures with Modern ES Syntax for this use case.
*/

function account(){let balance=100; return {read:()=>balance,deposit:n=>balance+=n};} const a=account(); a.deposit(50); console.log(a.read());

/*
Expected Output:

150
*/
