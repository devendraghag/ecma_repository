/*
Program: 07 — WeakRef is not a collection
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: WeakRef
Concept: WeakRef is not a collection
What you will learn:
How to use WeakRef for this use case.
*/

const obj={}; const ref=new WeakRef(obj); console.log(typeof ref[Symbol.iterator]);

/*
Expected Output:

undefined
*/
