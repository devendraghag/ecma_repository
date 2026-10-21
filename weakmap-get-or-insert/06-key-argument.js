/*
Program: 06 - key argument
Difficulty: Medium
Feature: WeakMap getOrInsert
Edition: ES2026
Concept: key argument
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: key argument.
*/

if (
    typeof WeakMap.prototype.getOrInsert === "function" &&
    typeof WeakMap.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new WeakMap();
    console.log(m.getOrInsertComputed(key, (k) => k === key));
} else {
    console.log("SKIP: WeakMap getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: WeakMap getOrInsert is not supported by this runtime
*/
