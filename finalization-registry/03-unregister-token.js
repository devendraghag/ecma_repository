/*
Program: 03 - unregister token
Difficulty: Easy
Feature: FinalizationRegistry
Edition: ES2021
Concept: unregister token
What you will learn:
Register and unregister cleanup holdings without assuming garbage-collection timing. Focus: unregister token.
*/

const registry = new FinalizationRegistry(() => {});
const target = {},
    token = {};
registry.register(target, "held", token);
console.log(registry.unregister(token));
/*
Expected Output:

true
*/
