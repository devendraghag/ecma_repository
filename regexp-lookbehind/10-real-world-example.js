/*
Program: 10 - price validation
Difficulty: Real-world / Interview
Feature: RegExp Lookbehind
Edition: ES2018
Concept: price validation
What you will learn:
Match based on preceding text without consuming that prefix. Focus: price validation.
*/

const pattern = new RegExp("(?<=price=)\\d+", "");
console.log(pattern.test("price=250"));
/*
Expected Output:

true
*/
