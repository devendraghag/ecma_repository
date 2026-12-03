/*
Program: 08 - same branch invalid
Difficulty: Hard
Feature: RegExp Duplicate Named Groups
Edition: ES2025
Concept: same branch invalid
What you will learn:
Reuse a capture name in mutually exclusive alternatives and read the matched branch. Focus: same branch invalid.
*/

if (
    (() => {
        try {
            new RegExp("(?<x>a)|(?<x>b)");
            return true;
        } catch {
            return false;
        }
    })()
) {
    try {
        new RegExp("(?<x>a)(?<x>b)");
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log(
        "SKIP: RegExp Duplicate Named Groups is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

SyntaxError

Unsupported runtime output:
SKIP: RegExp Duplicate Named Groups is not supported by this runtime
*/
