/*
Program: 08 - delete reinsert
Difficulty: Hard
Feature: for in Enumeration Order
Edition: ES2020
Concept: delete reinsert
What you will learn:
Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion. Focus: delete reinsert.
*/

const x = { a: 1, b: 2 };
delete x.a;
x.a = 3;
const out = [];
for (const k in x) out.push(k);
console.log(out.join(","));
/*
Expected Output:

b,a
*/
