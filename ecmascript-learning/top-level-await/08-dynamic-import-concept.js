/*
Feature: Top-Level await
Concept: Await a real dynamically imported ES module
What you will learn:
Await a real dynamically imported ES module.
*/

const moduleInfo = await import("./feature-module.mjs");
console.log(moduleInfo.name);

/*
Expected Output:

feature-module
*/
