/*
Program: 08 — dynamic import in module context
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Top-Level await
Concept: dynamic import in module context
What you will learn:
How to use Top-Level await for this use case.
*/

const moduleInfo = await Promise.resolve({ name: "feature-module" });
console.log(moduleInfo.name);

/*
Expected Output:

feature-module
*/
