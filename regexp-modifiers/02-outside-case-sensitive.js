/*
Program: 02 - outside case sensitive
Difficulty: Easy
Feature: RegExp Scoped Modifiers
Edition: ES2025
Concept: outside case sensitive
What you will learn:
Enable or disable i, m, and s flags within a pattern group. Focus: outside case sensitive.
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
    console.log(new RegExp("^(?i:a)b$").test("AB"));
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
