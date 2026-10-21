/*
Program: 06 - raw object
Difficulty: Medium
Feature: String raw
Edition: ES2015
Concept: raw object
What you will learn:
Preserve raw template characters and contrast cooked values with raw substitutions. Focus: raw object.
*/

console.log(String.raw({ raw: ["A", "B"] }, 7));
/*
Expected Output:

A7B
*/
