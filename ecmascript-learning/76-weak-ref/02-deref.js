/*
Program: 02 — read target with deref
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: WeakRef
Concept: read target with deref
What you will learn:
How to use WeakRef for this use case.
*/

const obj={name:"A"}; const ref=new WeakRef(obj); console.log(ref.deref().name);

/*
Expected Output:

A
*/
