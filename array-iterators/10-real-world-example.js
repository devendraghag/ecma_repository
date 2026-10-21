/*
Program: 10 - indexed records
Difficulty: Real-world / Interview
Feature: Array Iterators
Edition: ES2015
Concept: indexed records
What you will learn:
Compare keys, values, entries, iterator state, sparse slots, and live traversal. Focus: indexed records.
*/

const out = [];
for (const [i, name] of ["Asha", "Ravi"].entries()) out.push(i + ":" + name);
console.log(out.join(","));
/*
Expected Output:

0:Asha,1:Ravi
*/
