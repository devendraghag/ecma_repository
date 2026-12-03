/*
Program: 06 - namespace is non extensible
Difficulty: Medium
Feature: ECMAScript Module Edge Cases
Edition: ES2015–ES2025
Concept: namespace is non extensible
What you will learn:
Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies. Focus: namespace is non extensible.
*/

const ns = await import("./support/live.js");
console.log(Object.isExtensible(ns));
/*
Expected Output:

false
*/
