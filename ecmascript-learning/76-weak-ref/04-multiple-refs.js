/*
Program: 04 — multiple weak refs to same object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: WeakRef
Concept: multiple weak refs to same object
What you will learn:
How to use WeakRef for this use case.
*/

const obj={id:1}; const a=new WeakRef(obj),b=new WeakRef(obj); console.log(a.deref()===b.deref());

/*
Expected Output:

true
*/
