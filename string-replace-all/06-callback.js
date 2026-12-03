/*
Program: 06 - callback
Difficulty: Medium
Feature: String replaceAll
Edition: ES2021
Concept: callback
What you will learn:
Replace every occurrence using strings, global regexes, or callbacks. Focus: callback.
*/

console.log("a1 b2".replaceAll(/\d/g, (m) => String(Number(m) * 2)));
/*
Expected Output:

a2 b4
*/
