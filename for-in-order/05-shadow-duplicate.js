/*
Program: 05 - shadow duplicate
Difficulty: Medium
Feature: for in Enumeration Order
Edition: ES2020
Concept: shadow duplicate
What you will learn:
Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion. Focus: shadow duplicate.
*/

const x = Object.create({ a: 1 });
x.a = 2;
const out = [];
for (const k in x) out.push(k);
console.log(out.join(","));
/*
Expected Output:

a
*/
