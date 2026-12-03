/*
Program: 01 — create WeakRef
Difficulty: Easy
Feature: WeakRef
Concept: create WeakRef
What you will learn:
How to use WeakRef for this use case.
*/

const obj = { id: 1 };
const ref = new WeakRef(obj);
console.log(ref instanceof WeakRef);

/*
Expected Output:

true
*/
