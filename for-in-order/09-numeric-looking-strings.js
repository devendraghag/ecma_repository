/*
Program: 09 - numeric-looking strings
Difficulty: Hard
Feature: for in Enumeration Order
Edition: ES2020
Concept: numeric-looking strings
What you will learn:
Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion. Focus: numeric-looking strings.
*/

const x = { "01": 1, 1: 2 };
const out = [];
for (const k in x) out.push(k);
console.log(out.join(","));
/*
Expected Output:

1,01
*/
