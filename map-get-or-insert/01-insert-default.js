/*
Program: 01 - insert default
Difficulty: Easy
Feature: Map getOrInsert
Edition: ES2026
Concept: insert default
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: insert default.
*/

if (
    typeof Map.prototype.getOrInsert === "function" &&
    typeof Map.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new Map();
    console.log(m.getOrInsert(key, 7), m.get(key));
} else {
    console.log("SKIP: Map getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

7 7

Unsupported runtime output:
SKIP: Map getOrInsert is not supported by this runtime
*/
