/*
Program: 06 - symbols excluded
Difficulty: Medium
Feature: for in Enumeration Order
Edition: ES2020
Concept: symbols excluded
What you will learn:
Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion. Focus: symbols excluded.
*/

const x = { a: 1, [Symbol()]: 2 };
const out = [];
for (const k in x) out.push(k);
console.log(out.join(","));
/*
Expected Output:

a
*/
