/*
Program: 06 - multiple registrations token
Difficulty: Medium
Feature: FinalizationRegistry
Edition: ES2021
Concept: multiple registrations token
What you will learn:
Register and unregister cleanup holdings without assuming garbage-collection timing. Focus: multiple registrations token.
*/

const registry = new FinalizationRegistry(() => {});
const a = {},
    b = {},
    token = {};
registry.register(a, "A", token);
registry.register(b, "B", token);
console.log(registry.unregister(token));
/*
Expected Output:

true
*/
