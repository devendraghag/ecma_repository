/*
Program: 05 - scoped dotAll
Difficulty: Medium
Feature: RegExp Scoped Modifiers
Edition: ES2025
Concept: scoped dotAll
What you will learn:
Enable or disable i, m, and s flags within a pattern group. Focus: scoped dotAll.
*/

if (
    (() => {
        try {
            new RegExp("(?i:a)");
            return true;
        } catch {
            return false;
        }
    })()
) {
    console.log(new RegExp("^(?s:a.b)$").test("a\nb"));
} else {
    console.log(
        "SKIP: RegExp Scoped Modifiers is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: RegExp Scoped Modifiers is not supported by this runtime
*/
