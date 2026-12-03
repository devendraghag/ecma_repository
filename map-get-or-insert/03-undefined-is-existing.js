/*
Program: 03 - undefined is existing
Difficulty: Easy
Feature: Map getOrInsert
Edition: ES2026
Concept: undefined is existing
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: undefined is existing.
*/

if (
    typeof Map.prototype.getOrInsert === "function" &&
    typeof Map.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new Map();
    m.set(key, undefined);
    console.log(m.getOrInsert(key, 7), m.has(key));
} else {
    console.log("SKIP: Map getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

undefined true

Unsupported runtime output:
SKIP: Map getOrInsert is not supported by this runtime
*/
