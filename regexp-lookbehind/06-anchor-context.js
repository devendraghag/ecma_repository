/*
Program: 06 - anchor context
Difficulty: Medium
Feature: RegExp Lookbehind
Edition: ES2018
Concept: anchor context
What you will learn:
Match based on preceding text without consuming that prefix. Focus: anchor context.
*/

const pattern = new RegExp("(?<=^)A", "");
console.log(pattern.test("Asha"));
/*
Expected Output:

true
*/
