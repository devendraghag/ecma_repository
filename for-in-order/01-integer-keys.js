/*
Program: 01 - integer keys
Difficulty: Easy
Feature: for in Enumeration Order
Edition: ES2020
Concept: integer keys
What you will learn:
Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion. Focus: integer keys.
*/

const x = { 10: "a", 2: "b", 1: "c" };
const out = [];
for (const k in x) out.push(k);
console.log(out.join(","));
/*
Expected Output:

1,2,10
*/
