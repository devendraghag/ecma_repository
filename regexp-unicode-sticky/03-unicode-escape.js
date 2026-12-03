/*
Program: 03 - unicode escape
Difficulty: Easy
Feature: RegExp Unicode and Sticky Flags
Edition: ES2015
Concept: unicode escape
What you will learn:
Use Unicode-aware matching, sticky positions, and flags inspection. Focus: unicode escape.
*/

console.log(/\u{1F600}/u.test("😀"));
/*
Expected Output:

true
*/
