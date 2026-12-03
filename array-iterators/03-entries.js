/*
Program: 03 - entries
Difficulty: Easy
Feature: Array Iterators
Edition: ES2015
Concept: entries
What you will learn:
Compare keys, values, entries, iterator state, sparse slots, and live traversal. Focus: entries.
*/

console.log(JSON.stringify([...["A", "B"].entries()]));
/*
Expected Output:

[[0,"A"],[1,"B"]]
*/
