/*
Program: 10 - Annex B block function
Difficulty: Real-world / Interview
Feature: Legacy ECMAScript Compatibility Features
Edition: ES1–Annex B
Concept: Annex B block function
What you will learn:
Keep non-recommended legacy APIs identifiable and explain their compatibility-only status with isolated examples. Focus: Annex B block function.
*/

if (true) {
    function legacyBlockFunction() {
        return 7;
    }
}
console.log(typeof legacyBlockFunction);
/*
Expected Output:

function
*/
