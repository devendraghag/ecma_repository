/*
Program: 07 - scoped multiline
Difficulty: Hard
Feature: RegExp Scoped Modifiers
Edition: ES2025
Concept: scoped multiline
What you will learn:
Enable or disable i, m, and s flags within a pattern group. Focus: scoped multiline.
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
    console.log(new RegExp("(?m:^a$)").test("x\na\ny"));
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
