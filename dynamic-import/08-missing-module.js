/*
Program: 08 - missing module
Difficulty: Hard
Feature: Dynamic import
Edition: ES2020
Concept: missing module
What you will learn:
Load real ES modules asynchronously and inspect caching, namespaces, and failures. Focus: missing module.
*/

try {
    await import("./not-present.js");
} catch (e) {
    console.log(e.code);
}
/*
Expected Output:

ERR_MODULE_NOT_FOUND
*/
