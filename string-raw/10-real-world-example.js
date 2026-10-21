/*
Program: 10 - regex source
Difficulty: Real-world / Interview
Feature: String raw
Edition: ES2015
Concept: regex source
What you will learn:
Preserve raw template characters and contrast cooked values with raw substitutions. Focus: regex source.
*/

const source = String.raw`^\d+$`;
console.log(new RegExp(source).test("123"));
/*
Expected Output:

true
*/
