/*
Program: 03 - backreference
Difficulty: Easy
Feature: RegExp Named Capture Groups
Edition: ES2018
Concept: backreference
What you will learn:
Read named groups and use named backreferences or replacement tokens. Focus: backreference.
*/

console.log(/^(?<word>\w+) \k<word>$/.test("hi hi"));
/*
Expected Output:

true
*/
