/*
Program: 06 — strong reference keeps target available
Difficulty: Medium
Feature: WeakRef
Concept: strong reference keeps target available
What you will learn:
How to use WeakRef for this use case.
*/

const obj = { x: 1 };
const ref = new WeakRef(obj);
console.log(Boolean(ref.deref()));

/*
Expected Output:

true
*/
