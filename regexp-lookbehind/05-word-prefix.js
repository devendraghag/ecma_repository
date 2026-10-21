/*
Program: 05 - word prefix
Difficulty: Medium
Feature: RegExp Lookbehind
Edition: ES2018
Concept: word prefix
What you will learn:
Match based on preceding text without consuming that prefix. Focus: word prefix.
*/

const pattern = new RegExp("(?<=order:)paid", "");
console.log(pattern.test("order:paid"));
/*
Expected Output:

true
*/
