/*
Program: 09 - callback not synchronously forced
Difficulty: Hard
Feature: FinalizationRegistry
Edition: ES2021
Concept: callback not synchronously forced
What you will learn:
Registration does not synchronously invoke cleanup; do not expect a later callback at a fixed time..
*/

let cleaned = false;
const registry = new FinalizationRegistry(() => {
    cleaned = true;
});
const x = {};
registry.register(x, "held");
console.log(cleaned);
/*
Expected Output:

false
*/
