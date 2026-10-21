/*
Program: 08 - dynamic import
Difficulty: Hard
Feature: ECMAScript Modules
Edition: ES2015
Concept: dynamic import
What you will learn:
Use real imports, exports, live bindings, namespace objects, and dynamic loading. Focus: dynamic import.
*/

const tools = await import("./support.js");
console.log(tools.add(5, 6));
/*
Expected Output:

11
*/
