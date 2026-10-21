/*
Program: 07 - separate keys
Difficulty: Hard
Feature: WeakMap getOrInsert
Edition: ES2026
Concept: separate keys
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: separate keys.
*/

if (
    typeof WeakMap.prototype.getOrInsert === "function" &&
    typeof WeakMap.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new WeakMap();
    m.getOrInsert(key, 1);
    console.log(m.getOrInsert(other, 2), m.get(key));
} else {
    console.log("SKIP: WeakMap getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

2 1

Unsupported runtime output:
SKIP: WeakMap getOrInsert is not supported by this runtime
*/
