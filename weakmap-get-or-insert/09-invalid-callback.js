/*
Program: 09 - invalid callback
Difficulty: Hard
Feature: WeakMap getOrInsert
Edition: ES2026
Concept: invalid callback
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: invalid callback.
*/

if (
    typeof WeakMap.prototype.getOrInsert === "function" &&
    typeof WeakMap.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new WeakMap();
    try {
        m.getOrInsertComputed(key, 7);
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log("SKIP: WeakMap getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

TypeError

Unsupported runtime output:
SKIP: WeakMap getOrInsert is not supported by this runtime
*/
