/*
Program: 08 - same target holdings invalid
Difficulty: Hard
Feature: FinalizationRegistry
Edition: ES2021
Concept: same target holdings invalid
What you will learn:
Register and unregister cleanup holdings without assuming garbage-collection timing. Focus: same target holdings invalid.
*/

const registry = new FinalizationRegistry(() => {});
const x = {};
try {
    registry.register(x, x);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
