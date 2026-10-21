/*
Program: 01 - scoped ignore case
Difficulty: Easy
Feature: RegExp Scoped Modifiers
Edition: ES2025
Concept: scoped ignore case
What you will learn:
Enable or disable i, m, and s flags within a pattern group. Focus: scoped ignore case.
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
    console.log(new RegExp("^(?i:a)b$").test("Ab"));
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
