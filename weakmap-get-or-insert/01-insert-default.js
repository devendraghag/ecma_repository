/*
Program: 01 - insert default
Difficulty: Easy
Feature: WeakMap getOrInsert
Edition: ES2026
Concept: insert default
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: insert default.
*/

if (
    typeof WeakMap.prototype.getOrInsert === "function" &&
    typeof WeakMap.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new WeakMap();
    console.log(m.getOrInsert(key, 7), m.get(key));
} else {
    console.log("SKIP: WeakMap getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

7 7

Unsupported runtime output:
SKIP: WeakMap getOrInsert is not supported by this runtime
*/
