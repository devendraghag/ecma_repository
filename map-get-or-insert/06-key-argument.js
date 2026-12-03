/*
Program: 06 - key argument
Difficulty: Medium
Feature: Map getOrInsert
Edition: ES2026
Concept: key argument
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: key argument.
*/

if (
    typeof Map.prototype.getOrInsert === "function" &&
    typeof Map.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new Map();
    console.log(m.getOrInsertComputed(key, (k) => k === key));
} else {
    console.log("SKIP: Map getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Map getOrInsert is not supported by this runtime
*/
