/*
Program: 07 - namespace assignment failure
Difficulty: Hard
Feature: ECMAScript Module Edge Cases
Edition: ES2015–ES2025
Concept: namespace assignment failure
What you will learn:
Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies. Focus: namespace assignment failure.
*/

const ns = await import("./support/live.js");
try {
    ns.value = 9;
} catch (error) {
    console.log(error.name);
}
/*
Expected Output:

TypeError
*/
