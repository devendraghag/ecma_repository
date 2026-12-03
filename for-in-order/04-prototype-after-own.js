/*
Program: 04 - prototype after own
Difficulty: Medium
Feature: for in Enumeration Order
Edition: ES2020
Concept: prototype after own
What you will learn:
Demonstrate own integer-key ordering, insertion order, prototype traversal, and symbol exclusion. Focus: prototype after own.
*/

const x = Object.create({ parent: 1 });
x.own = 2;
const out = [];
for (const k in x) out.push(k);
console.log(out.join(","));
/*
Expected Output:

own,parent
*/
