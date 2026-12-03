/*
Program: 04 - disabled mismatch
Difficulty: Medium
Feature: RegExp Scoped Modifiers
Edition: ES2025
Concept: disabled mismatch
What you will learn:
Enable or disable i, m, and s flags within a pattern group. Focus: disabled mismatch.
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
    console.log(new RegExp("^(?-i:a)b$", "i").test("AB"));
} else {
    console.log(
        "SKIP: RegExp Scoped Modifiers is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: RegExp Scoped Modifiers is not supported by this runtime
*/
