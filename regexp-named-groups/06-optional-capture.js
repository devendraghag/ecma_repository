/*
Program: 06 - optional capture
Difficulty: Medium
Feature: RegExp Named Capture Groups
Edition: ES2018
Concept: optional capture
What you will learn:
Read named groups and use named backreferences or replacement tokens. Focus: optional capture.
*/

console.log(/(?<x>a)?b/.exec("b").groups.x);
/*
Expected Output:

undefined
*/
