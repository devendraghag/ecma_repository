/*
Program: 09 - no match
Difficulty: Hard
Feature: RegExp Named Capture Groups
Edition: ES2018
Concept: no match
What you will learn:
Read named groups and use named backreferences or replacement tokens. Focus: no match.
*/

console.log(/(?<x>a)/.exec("b"));
/*
Expected Output:

null
*/
