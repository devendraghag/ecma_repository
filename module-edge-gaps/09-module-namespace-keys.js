/*
Program: 09 - module namespace keys
Difficulty: Hard
Feature: ECMAScript Module Edge Cases
Edition: ES2015–ES2025
Concept: module namespace keys
What you will learn:
Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies. Focus: module namespace keys.
*/

const ns = await import("./support/barrel.js");
console.log(Object.keys(ns).join(","));
/*
Expected Output:

answer
*/
