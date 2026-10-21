/*
Program: 03 - negative
Difficulty: Easy
Feature: RegExp Lookbehind
Edition: ES2018
Concept: negative
What you will learn:
Match based on preceding text without consuming that prefix. Focus: negative.
*/

const pattern = new RegExp("(?<!USD )\\b42\\b", "");
console.log(pattern.test("EUR 42"));
/*
Expected Output:

true
*/
