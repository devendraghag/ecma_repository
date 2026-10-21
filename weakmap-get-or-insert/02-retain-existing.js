/*
Program: 02 - retain existing
Difficulty: Easy
Feature: WeakMap getOrInsert
Edition: ES2026
Concept: retain existing
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: retain existing.
*/

if (
    typeof WeakMap.prototype.getOrInsert === "function" &&
    typeof WeakMap.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new WeakMap();
    m.set(key, 1);
    console.log(m.getOrInsert(key, 7));
} else {
    console.log("SKIP: WeakMap getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

1

Unsupported runtime output:
SKIP: WeakMap getOrInsert is not supported by this runtime
*/
