/*
Program: 09 - constructor copy
Difficulty: Hard
Feature: RegExp Unicode and Sticky Flags
Edition: ES2015
Concept: constructor copy
What you will learn:
Use Unicode-aware matching, sticky positions, and flags inspection. Focus: constructor copy.
*/

const p = new RegExp(/a/g, "i");
console.log(p.flags, p.test("A"));
/*
Expected Output:

i true
*/
