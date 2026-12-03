/*
Program: 08 - alternate prefix
Difficulty: Hard
Feature: RegExp Lookbehind
Edition: ES2018
Concept: alternate prefix
What you will learn:
Match based on preceding text without consuming that prefix. Focus: alternate prefix.
*/

const pattern = new RegExp("(?<=USD |EUR )42", "");
console.log(pattern.test("EUR 42"));
/*
Expected Output:

true
*/
