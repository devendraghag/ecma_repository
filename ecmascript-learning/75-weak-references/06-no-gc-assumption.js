/*
Program: 06 — code does not assume collection
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Weak References
Concept: code does not assume collection
What you will learn:
How to use Weak References for this use case.
*/

const obj={x:1}; const ref=new WeakRef(obj); console.log(Boolean(ref.deref()));

/*
Expected Output:

true
*/
