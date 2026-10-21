/*
Program: 02 - register return
Difficulty: Easy
Feature: FinalizationRegistry
Edition: ES2021
Concept: register return
What you will learn:
Register and unregister cleanup holdings without assuming garbage-collection timing. Focus: register return.
*/

const registry = new FinalizationRegistry(() => {});
const target = {};
console.log(registry.register(target, "held"));
/*
Expected Output:

undefined
*/
