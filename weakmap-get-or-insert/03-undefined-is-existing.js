/*
Program: 03 - undefined is existing
Difficulty: Easy
Feature: WeakMap getOrInsert
Edition: ES2026
Concept: undefined is existing
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: undefined is existing.
*/

if (
    typeof WeakMap.prototype.getOrInsert === "function" &&
    typeof WeakMap.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new WeakMap();
    m.set(key, undefined);
    console.log(m.getOrInsert(key, 7), m.has(key));
} else {
    console.log("SKIP: WeakMap getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

undefined true

Unsupported runtime output:
SKIP: WeakMap getOrInsert is not supported by this runtime
*/
