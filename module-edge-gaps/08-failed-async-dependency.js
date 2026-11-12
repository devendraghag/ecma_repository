/*
Program: 08 - failed async dependency
Difficulty: Hard
Feature: ECMAScript Module Edge Cases
Edition: ES2015–ES2025
Concept: failed async dependency
What you will learn:
Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies. Focus: failed async dependency.
*/

try {
    await import("./support/failing-async.js");
} catch (error) {
    console.log(error.message);
}
/*
Expected Output:

dependency failed
*/
