/*
Program: 04 - negative excluded
Difficulty: Medium
Feature: RegExp Lookbehind
Edition: ES2018
Concept: negative excluded
What you will learn:
Match based on preceding text without consuming that prefix. Focus: negative excluded.
*/

const pattern = new RegExp("(?<!USD )\\b42\\b", "");
console.log(pattern.test("USD 42"));
/*
Expected Output:

false
*/
