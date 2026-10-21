/*
Program: 07 - live array
Difficulty: Hard
Feature: Array Iterators
Edition: ES2015
Concept: live array
What you will learn:
Compare keys, values, entries, iterator state, sparse slots, and live traversal. Focus: live array.
*/

const a = [1];
const it = a.values();
a.push(2);
console.log([...it].join(","));
/*
Expected Output:

1,2
*/
