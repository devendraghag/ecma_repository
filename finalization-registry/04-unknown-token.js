/*
Program: 04 - unknown token
Difficulty: Medium
Feature: FinalizationRegistry
Edition: ES2021
Concept: unknown token
What you will learn:
Register and unregister cleanup holdings without assuming garbage-collection timing. Focus: unknown token.
*/

const registry = new FinalizationRegistry(() => {});
console.log(registry.unregister({}));
/*
Expected Output:

false
*/
