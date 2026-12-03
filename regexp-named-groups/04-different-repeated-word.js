/*
Program: 04 - different repeated word
Difficulty: Medium
Feature: RegExp Named Capture Groups
Edition: ES2018
Concept: different repeated word
What you will learn:
Read named groups and use named backreferences or replacement tokens. Focus: different repeated word.
*/

console.log(/^(?<word>\w+) \k<word>$/.test("hi bye"));
/*
Expected Output:

false
*/
