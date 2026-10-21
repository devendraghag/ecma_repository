/*
Program: 09 - invalid callback
Difficulty: Hard
Feature: Map getOrInsert
Edition: ES2026
Concept: invalid callback
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: invalid callback.
*/

if (
    typeof Map.prototype.getOrInsert === "function" &&
    typeof Map.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new Map();
    try {
        m.getOrInsertComputed(key, 7);
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log("SKIP: Map getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

TypeError

Unsupported runtime output:
SKIP: Map getOrInsert is not supported by this runtime
*/
