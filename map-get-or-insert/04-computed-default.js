/*
Program: 04 - computed default
Difficulty: Medium
Feature: Map getOrInsert
Edition: ES2026
Concept: computed default
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: computed default.
*/

if (
    typeof Map.prototype.getOrInsert === "function" &&
    typeof Map.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new Map();
    console.log(m.getOrInsertComputed(key, () => 9));
} else {
    console.log("SKIP: Map getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

9

Unsupported runtime output:
SKIP: Map getOrInsert is not supported by this runtime
*/
