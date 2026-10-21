/*
Program: 08 - iterator itself
Difficulty: Hard
Feature: Array Iterators
Edition: ES2015
Concept: iterator itself
What you will learn:
Compare keys, values, entries, iterator state, sparse slots, and live traversal. Focus: iterator itself.
*/

const it = [1].values();
console.log(it[Symbol.iterator]() === it);
/*
Expected Output:

true
*/
