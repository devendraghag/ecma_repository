/*
Program: 04 — create WeakRef
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Weak References
Concept: create WeakRef
What you will learn:
How to use Weak References for this use case.
*/

const obj={id:1}; const ref=new WeakRef(obj); console.log(ref.deref().id);

/*
Expected Output:

1
*/
