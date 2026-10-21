/*
Program: 10 - group accumulation
Difficulty: Real-world / Interview
Feature: Map getOrInsert
Edition: ES2026
Concept: group accumulation
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: group accumulation.
*/

if (
    typeof Map.prototype.getOrInsert === "function" &&
    typeof Map.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new Map();
    m.getOrInsertComputed(key, () => []).push("A");
    m.getOrInsertComputed(key, () => []).push("B");
    console.log(m.get(key).join(","));
} else {
    console.log("SKIP: Map getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

A,B

Unsupported runtime output:
SKIP: Map getOrInsert is not supported by this runtime
*/
