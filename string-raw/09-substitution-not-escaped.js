/*
Program: 09 - substitution not escaped
Difficulty: Hard
Feature: String raw
Edition: ES2015
Concept: substitution not escaped
What you will learn:
Preserve raw template characters and contrast cooked values with raw substitutions. Focus: substitution not escaped.
*/

const value = "x\ny";
console.log(String.raw`${value}`.split("\n").length);
/*
Expected Output:

2
*/
