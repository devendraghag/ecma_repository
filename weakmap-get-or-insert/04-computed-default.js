/*
Program: 04 - computed default
Difficulty: Medium
Feature: WeakMap getOrInsert
Edition: ES2026
Concept: computed default
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: computed default.
*/

if (
    typeof WeakMap.prototype.getOrInsert === "function" &&
    typeof WeakMap.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new WeakMap();
    console.log(m.getOrInsertComputed(key, () => 9));
} else {
    console.log("SKIP: WeakMap getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

9

Unsupported runtime output:
SKIP: WeakMap getOrInsert is not supported by this runtime
*/
