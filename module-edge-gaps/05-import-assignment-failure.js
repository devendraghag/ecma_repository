/*
Program: 05 - import assignment failure
Difficulty: Medium
Feature: ECMAScript Module Edge Cases
Edition: ES2015–ES2025
Concept: import assignment failure
What you will learn:
Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies. Focus: import assignment failure.
*/

try {
    await import("./support/invalid-assignment.js");
} catch (error) {
    console.log(error.name);
}
/*
Expected Output:

SyntaxError
*/
