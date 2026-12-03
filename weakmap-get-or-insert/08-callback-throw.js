/*
Program: 08 - callback throw
Difficulty: Hard
Feature: WeakMap getOrInsert
Edition: ES2026
Concept: callback throw
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: callback throw.
*/

if (
    typeof WeakMap.prototype.getOrInsert === "function" &&
    typeof WeakMap.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new WeakMap();
    try {
        m.getOrInsertComputed(key, () => {
            throw new Error("bad");
        });
    } catch (e) {
        console.log(e.message, m.has(key));
    }
} else {
    console.log("SKIP: WeakMap getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

bad false

Unsupported runtime output:
SKIP: WeakMap getOrInsert is not supported by this runtime
*/
