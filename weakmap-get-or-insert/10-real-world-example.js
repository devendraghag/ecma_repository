/*
Program: 10 - group accumulation
Difficulty: Real-world / Interview
Feature: WeakMap getOrInsert
Edition: ES2026
Concept: group accumulation
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: group accumulation.
*/

if (
    typeof WeakMap.prototype.getOrInsert === "function" &&
    typeof WeakMap.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new WeakMap();
    m.getOrInsertComputed(key, () => []).push("A");
    m.getOrInsertComputed(key, () => []).push("B");
    console.log(m.get(key).join(","));
} else {
    console.log("SKIP: WeakMap getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

A,B

Unsupported runtime output:
SKIP: WeakMap getOrInsert is not supported by this runtime
*/
