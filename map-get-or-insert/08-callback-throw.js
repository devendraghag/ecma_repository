/*
Program: 08 - callback throw
Difficulty: Hard
Feature: Map getOrInsert
Edition: ES2026
Concept: callback throw
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: callback throw.
*/

if (
    typeof Map.prototype.getOrInsert === "function" &&
    typeof Map.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new Map();
    try {
        m.getOrInsertComputed(key, () => {
            throw new Error("bad");
        });
    } catch (e) {
        console.log(e.message, m.has(key));
    }
} else {
    console.log("SKIP: Map getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

bad false

Unsupported runtime output:
SKIP: Map getOrInsert is not supported by this runtime
*/
