/*
Program: 03 - computed path
Difficulty: Easy
Feature: Dynamic import
Edition: ES2020
Concept: computed path
What you will learn:
Load real ES modules asynchronously and inspect caching, namespaces, and failures. Focus: computed path.
*/

const filename = "support";
const m = await import("./" + filename + ".js");
console.log(m.value);
/*
Expected Output:

7
*/
