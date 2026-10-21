/*
Program: 09 - all offsets
Difficulty: Hard
Feature: RegExp Match Indices
Edition: ES2022
Concept: all offsets
What you will learn:
Read start/end offsets for complete matches and capture groups with d. Focus: all offsets.
*/

console.log(
    JSON.stringify([..."a a".matchAll(/a/dg)].map((m) => m.indices[0]))
);
/*
Expected Output:

[[0,1],[2,3]]
*/
