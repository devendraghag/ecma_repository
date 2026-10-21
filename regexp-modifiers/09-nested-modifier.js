/*
Program: 09 - nested modifier
Difficulty: Hard
Feature: RegExp Scoped Modifiers
Edition: ES2025
Concept: nested modifier
What you will learn:
Enable or disable i, m, and s flags within a pattern group. Focus: nested modifier.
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
    console.log(new RegExp("^(?i:a(?-i:b))$").test("Ab"));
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
