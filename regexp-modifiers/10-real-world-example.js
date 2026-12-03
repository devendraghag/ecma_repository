/*
Program: 10 - case scoped prefix
Difficulty: Real-world / Interview
Feature: RegExp Scoped Modifiers
Edition: ES2025
Concept: case scoped prefix
What you will learn:
Enable or disable i, m, and s flags within a pattern group. Focus: case scoped prefix.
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
    const p = new RegExp("^(?i:ord)-[A-Z]+$");
    console.log(p.test("Ord-ABC"), p.test("Ord-abc"));
} else {
    console.log(
        "SKIP: RegExp Scoped Modifiers is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

true false

Unsupported runtime output:
SKIP: RegExp Scoped Modifiers is not supported by this runtime
*/
