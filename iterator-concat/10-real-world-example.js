/*
Program: 10 - merge batches
Difficulty: Real-world / Interview
Feature: Iterator concat
Edition: ES2026
Concept: merge batches
What you will learn:
Lazily sequence multiple synchronous iterable sources without creating an intermediate array. Focus: merge batches.
*/

if (typeof Iterator === "function" && typeof Iterator.concat === "function") {
    const ids = Iterator.concat([{ id: 1 }], [{ id: 2 }, { id: 3 }])
        .map((x) => x.id)
        .toArray();
    console.log(ids.join(","));
} else {
    console.log("SKIP: Iterator concat is not supported by this runtime");
}
/*
Expected Output (when supported):

1,2,3

Unsupported runtime output:
SKIP: Iterator concat is not supported by this runtime
*/
