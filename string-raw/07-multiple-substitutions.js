/*
Program: 07 - multiple substitutions
Difficulty: Hard
Feature: String raw
Edition: ES2015
Concept: multiple substitutions
What you will learn:
Preserve raw template characters and contrast cooked values with raw substitutions. Focus: multiple substitutions.
*/

console.log(String.raw({ raw: ["A", "B", "C"] }, 1, 2));
/*
Expected Output:

A1B2C
*/
