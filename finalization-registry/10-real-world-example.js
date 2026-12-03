/*
Program: 10 - explicit release
Difficulty: Real-world / Interview
Feature: FinalizationRegistry
Edition: ES2021
Concept: explicit release
What you will learn:
Register and unregister cleanup holdings without assuming garbage-collection timing. Focus: explicit release.
*/

const registry = new FinalizationRegistry(() => {});
const resource = {},
    token = {};
registry.register(resource, "resource-id", token);
console.log("Released:" + registry.unregister(token));
/*
Expected Output:

Released:true
*/
