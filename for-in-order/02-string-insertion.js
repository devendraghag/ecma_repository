/*
Program: 02 - string insertion
Difficulty: Easy
Feature: for in Enumeration Order
Edition: ES2020
Concept: string insertion
What you will learn:
Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion. Focus: string insertion.
*/

const x = { b: 1, a: 2 };
const out = [];
for (const k in x) out.push(k);
console.log(out.join(","));
/*
Expected Output:

b,a
*/
