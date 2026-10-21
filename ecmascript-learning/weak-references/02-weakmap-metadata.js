/*
Program: 02 — WeakMap metadata
Difficulty: Easy
Feature: Weak References
Concept: WeakMap metadata
What you will learn:
How to use Weak References for this use case.
*/

const meta = new WeakMap();
const obj = {};
meta.set(obj, { seen: true });
console.log(meta.get(obj).seen);

/*
Expected Output:

true
*/
