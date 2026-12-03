/*
Program: 07 - null prototype groups
Difficulty: Hard
Feature: RegExp Named Capture Groups
Edition: ES2018
Concept: null prototype groups
What you will learn:
Read named groups and use named backreferences or replacement tokens. Focus: null prototype groups.
*/

console.log(Object.getPrototypeOf(/(?<x>a)/.exec("a").groups));
/*
Expected Output:

null
*/
