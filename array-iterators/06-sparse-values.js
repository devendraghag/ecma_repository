/*
Program: 06 - sparse values
Difficulty: Medium
Feature: Array Iterators
Edition: ES2015
Concept: sparse values
What you will learn:
Compare keys, values, entries, iterator state, sparse slots, and live traversal. Focus: sparse values.
*/

console.log(JSON.stringify([...new Array(2).values()]));
/*
Expected Output:

[null,null]
*/
