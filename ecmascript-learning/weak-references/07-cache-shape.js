/*
Program: 07 — weak cache shape
Difficulty: Medium-Hard
Feature: Weak References
Concept: weak cache shape
What you will learn:
How to use Weak References for this use case.
*/

const cache = new Map();
const obj = { id: 1 };
cache.set(obj.id, new WeakRef(obj));
console.log(cache.get(1).deref()?.id);

/*
Expected Output:

1
*/
