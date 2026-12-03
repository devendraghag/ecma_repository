/*
Program: 07 - separate keys
Difficulty: Hard
Feature: Map getOrInsert
Edition: ES2026
Concept: separate keys
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: separate keys.
*/

if (
    typeof Map.prototype.getOrInsert === "function" &&
    typeof Map.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new Map();
    m.getOrInsert(key, 1);
    console.log(m.getOrInsert(other, 2), m.get(key));
} else {
    console.log("SKIP: Map getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

2 1

Unsupported runtime output:
SKIP: Map getOrInsert is not supported by this runtime
*/
