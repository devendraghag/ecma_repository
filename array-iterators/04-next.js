/*
Program: 04 - next
Difficulty: Medium
Feature: Array Iterators
Edition: ES2015
Concept: next
What you will learn:
Compare keys, values, entries, iterator state, sparse slots, and live traversal. Focus: next.
*/

const it = [7].values();
console.log(it.next().value, it.next().done);
/*
Expected Output:

7 true
*/
