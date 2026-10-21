/*
Program: 10 - conditional feature
Difficulty: Real-world / Interview
Feature: Dynamic import
Edition: ES2020
Concept: conditional feature
What you will learn:
Load real ES modules asynchronously and inspect caching, namespaces, and failures. Focus: conditional feature.
*/

const enabled = true;
if (enabled) {
    const m = await import("./support.js");
    console.log("READY:" + m.value);
}
/*
Expected Output:

READY:7
*/
