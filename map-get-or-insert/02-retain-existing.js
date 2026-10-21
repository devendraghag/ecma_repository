/*
Program: 02 - retain existing
Difficulty: Easy
Feature: Map getOrInsert
Edition: ES2026
Concept: retain existing
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: retain existing.
*/

if (
    typeof Map.prototype.getOrInsert === "function" &&
    typeof Map.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new Map();
    m.set(key, 1);
    console.log(m.getOrInsert(key, 7));
} else {
    console.log("SKIP: Map getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

1

Unsupported runtime output:
SKIP: Map getOrInsert is not supported by this runtime
*/
