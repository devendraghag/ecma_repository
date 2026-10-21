/*
Program: 07 - primitive invalid
Difficulty: Hard
Feature: FinalizationRegistry
Edition: ES2021
Concept: primitive invalid
What you will learn:
Register and unregister cleanup holdings without assuming garbage-collection timing. Focus: primitive invalid.
*/

const registry = new FinalizationRegistry(() => {});
try {
    registry.register(1, "held");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
