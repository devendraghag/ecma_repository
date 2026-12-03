/*
Program: 08 - numeric access still works
Difficulty: Hard
Feature: RegExp Named Capture Groups
Edition: ES2018
Concept: numeric access still works
What you will learn:
Read named groups and use named backreferences or replacement tokens. Focus: numeric access still works.
*/

const m = /(?<x>a)/.exec("a");
console.log(m[1], m.groups.x);
/*
Expected Output:

a a
*/
