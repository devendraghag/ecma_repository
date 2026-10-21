/*
Program: 09 - module context
Difficulty: Hard
Feature: ECMAScript Modules
Edition: ES2015
Concept: module context
What you will learn:
Use real imports, exports, live bindings, namespace objects, and dynamic loading. Focus: module context.
*/

console.log(import.meta.url.endsWith(".js"), this === undefined);
/*
Expected Output:

true true
*/
