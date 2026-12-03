/*
Program: 01 - positive
Difficulty: Easy
Feature: RegExp Lookbehind
Edition: ES2018
Concept: positive
What you will learn:
Match based on preceding text without consuming that prefix. Focus: positive.
*/

const pattern = new RegExp("(?<=USD )\\d+", "");
console.log(pattern.test("USD 42"));
/*
Expected Output:

true
*/
