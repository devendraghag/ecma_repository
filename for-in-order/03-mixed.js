/*
Program: 03 - mixed
Difficulty: Easy
Feature: for in Enumeration Order
Edition: ES2020
Concept: mixed
What you will learn:
Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion. Focus: mixed.
*/

const x = { b: 1, 2: 2, a: 3, 1: 4 };
const out = [];
for (const k in x) out.push(k);
console.log(out.join(","));
/*
Expected Output:

1,2,b,a
*/
