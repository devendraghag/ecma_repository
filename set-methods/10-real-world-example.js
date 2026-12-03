/*
Program: 10 - permission audit
Difficulty: Real-world / Interview
Feature: Native Set Operations
Edition: ES2025
Concept: permission audit
What you will learn:
Use native set algebra and relationship predicates rather than manual spread/filter equivalents. Focus: permission audit.
*/

if (typeof Set.prototype.union === "function") {
    const required = new Set(["READ", "WRITE"]),
        granted = new Set(["READ"]);
    console.log([...required.difference(granted)].join(","));
} else {
    console.log("SKIP: Native Set Operations is not supported by this runtime");
}
/*
Expected Output (when supported):

WRITE

Unsupported runtime output:
SKIP: Native Set Operations is not supported by this runtime
*/
