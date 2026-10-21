/*
Program: 03 - map entries
Difficulty: Easy
Feature: Map and Set Iteration APIs
Edition: ES2015
Concept: map entries
What you will learn:
Inspect keys, values, entries, forEach arguments, clearing, and insertion order. Focus: map entries.
*/

console.log(JSON.stringify([...new Map([["a", 1]]).entries()]));
/*
Expected Output:

[["a",1]]
*/
