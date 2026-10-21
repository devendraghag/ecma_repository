/*
Program: 02 - missing prefix
Difficulty: Easy
Feature: RegExp Lookbehind
Edition: ES2018
Concept: missing prefix
What you will learn:
Match based on preceding text without consuming that prefix. Focus: missing prefix.
*/

const pattern = new RegExp("(?<=USD )\\d+", "");
console.log(pattern.test("EUR 42"));
/*
Expected Output:

false
*/
