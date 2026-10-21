/*
Program: 08 - original unchanged
Difficulty: Hard
Feature: Native Set Operations
Edition: ES2025
Concept: original unchanged
What you will learn:
Use native set algebra and relationship predicates rather than manual spread/filter equivalents. Focus: original unchanged.
*/

if (typeof Set.prototype.union === "function") {
    const a = new Set([1]);
    const b = a.union(new Set([2]));
    console.log(a.size, b.size, a === b);
} else {
    console.log("SKIP: Native Set Operations is not supported by this runtime");
}
/*
Expected Output (when supported):

1 2 false

Unsupported runtime output:
SKIP: Native Set Operations is not supported by this runtime
*/
