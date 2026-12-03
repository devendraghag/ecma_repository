/*
Feature: Weak References
Concept: Register cleanup holdings and explicitly unregister without relying on garbage collection
What you will learn:
Register cleanup holdings and explicitly unregister without relying on garbage collection.
*/

const registry = new FinalizationRegistry(() => {});
const target = {};
const token = {};
registry.register(target, "metadata", token);
console.log(typeof FinalizationRegistry);
console.log(registry.unregister(token));

/*
Expected Output:

function
true
*/
