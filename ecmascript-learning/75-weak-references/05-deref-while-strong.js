/*
Program: 05 — deref while strong reference exists
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Weak References
Concept: deref while strong reference exists
What you will learn:
How to use Weak References for this use case.
*/

const obj={name:"A"}; const ref=new WeakRef(obj); console.log(ref.deref()?.name);

/*
Expected Output:

A
*/
