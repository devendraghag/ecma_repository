/*
Program: 04 — create WeakRef
Difficulty: Medium
Feature: Weak References
Concept: create WeakRef
What you will learn:
How to use Weak References for this use case.
*/

const obj = { id: 1 };
const ref = new WeakRef(obj);
console.log(ref.deref().id);

/*
Expected Output:

1
*/
