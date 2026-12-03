/*
Program: 06 - sticky failure reset
Difficulty: Medium
Feature: RegExp Unicode and Sticky Flags
Edition: ES2015
Concept: sticky failure reset
What you will learn:
Use Unicode-aware matching, sticky positions, and flags inspection. Focus: sticky failure reset.
*/

const p = /a/y;
p.lastIndex = 1;
console.log(p.test("bb"), p.lastIndex);
/*
Expected Output:

false 0
*/
