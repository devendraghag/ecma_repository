/*
Program: 01 - named value
Difficulty: Easy
Feature: RegExp Named Capture Groups
Edition: ES2018
Concept: named value
What you will learn:
Read named groups and use named backreferences or replacement tokens. Focus: named value.
*/

console.log(/(?<id>\d+)/.exec("42").groups.id);
/*
Expected Output:

42
*/
