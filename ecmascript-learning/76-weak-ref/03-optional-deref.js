/*
Program: 03 — safe optional access after deref
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: WeakRef
Concept: safe optional access after deref
What you will learn:
How to use WeakRef for this use case.
*/

const obj={value:7}; const ref=new WeakRef(obj); console.log(ref.deref()?.value);

/*
Expected Output:

7
*/
