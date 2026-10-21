/*
Program: 05 - lazy callback
Difficulty: Medium
Feature: Map getOrInsert
Edition: ES2026
Concept: lazy callback
What you will learn:
Get an existing value or insert a default, optionally computed lazily. Focus: lazy callback.
*/

if (
    typeof Map.prototype.getOrInsert === "function" &&
    typeof Map.prototype.getOrInsertComputed === "function"
) {
    const key = {},
        other = {};
    const m = new Map();
    m.set(key, 1);
    let calls = 0;
    console.log(
        m.getOrInsertComputed(key, () => {
            calls++;
            return 9;
        }),
        calls
    );
} else {
    console.log("SKIP: Map getOrInsert is not supported by this runtime");
}
/*
Expected Output (when supported):

1 0

Unsupported runtime output:
SKIP: Map getOrInsert is not supported by this runtime
*/
