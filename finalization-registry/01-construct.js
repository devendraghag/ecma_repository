/*
Program: 01 - construct
Difficulty: Easy
Feature: FinalizationRegistry
Edition: ES2021
Concept: construct
What you will learn:
Register and unregister cleanup holdings without assuming garbage-collection timing. Focus: construct.
*/

const registry = new FinalizationRegistry(() => {});
console.log(registry instanceof FinalizationRegistry);
/*
Expected Output:

true
*/
