/*
Program: 09 - parallel loading
Difficulty: Hard
Feature: Dynamic import
Edition: ES2020
Concept: parallel loading
What you will learn:
Load real ES modules asynchronously and inspect caching, namespaces, and failures. Focus: parallel loading.
*/

const [a, b] = await Promise.all([
    import("./support.js"),
    import("./support.js")
]);
console.log(a.add(a.value, b.value));
/*
Expected Output:

14
*/
