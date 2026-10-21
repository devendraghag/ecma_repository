/*
Program: 05 - one-shot unregister
Difficulty: Medium
Feature: FinalizationRegistry
Edition: ES2021
Concept: one-shot unregister
What you will learn:
Register and unregister cleanup holdings without assuming garbage-collection timing. Focus: one-shot unregister.
*/

const registry = new FinalizationRegistry(() => {});
const target = {},
    token = {};
registry.register(target, "held", token);
console.log(registry.unregister(token), registry.unregister(token));
/*
Expected Output:

true false
*/
