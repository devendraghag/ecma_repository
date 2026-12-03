/*
Program: 07 - nonenumerable shadows
Difficulty: Hard
Feature: for in Enumeration Order
Edition: ES2020
Concept: nonenumerable shadows
What you will learn:
Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion. Focus: nonenumerable shadows.
*/

const x = Object.create({ a: 1 });
Object.defineProperty(x, "a", { value: 2 });
const out = [];
for (const k in x) out.push(k);
console.log(out.length);
/*
Expected Output:

0
*/
