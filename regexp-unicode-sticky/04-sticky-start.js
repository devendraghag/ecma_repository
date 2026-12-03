/*
Program: 04 - sticky start
Difficulty: Medium
Feature: RegExp Unicode and Sticky Flags
Edition: ES2015
Concept: sticky start
What you will learn:
Use Unicode-aware matching, sticky positions, and flags inspection. Focus: sticky start.
*/

const p = /a/y;
console.log(p.test("ba"));
/*
Expected Output:

false
*/
