/*
Program: 05 - sticky position
Difficulty: Medium
Feature: RegExp Unicode and Sticky Flags
Edition: ES2015
Concept: sticky position
What you will learn:
Use Unicode-aware matching, sticky positions, and flags inspection. Focus: sticky position.
*/

const p = /a/y;
p.lastIndex = 1;
console.log(p.test("ba"), p.lastIndex);
/*
Expected Output:

true 2
*/
