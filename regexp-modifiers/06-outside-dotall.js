/*
Program: 06 - outside dotAll
Difficulty: Medium
Feature: RegExp Scoped Modifiers
Edition: ES2025
Concept: outside dotAll
What you will learn:
Enable or disable i, m, and s flags within a pattern group. Focus: outside dotAll.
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
    console.log(new RegExp("^(?s:a.b).c$").test("a\nb\nc"));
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
