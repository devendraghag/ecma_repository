/*
Program: 08 - combined flags
Difficulty: Hard
Feature: RegExp Scoped Modifiers
Edition: ES2025
Concept: combined flags
What you will learn:
Enable or disable i, m, and s flags within a pattern group. Focus: combined flags.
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
    console.log(new RegExp("^(?is:a.b)$").test("A\nB"));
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
