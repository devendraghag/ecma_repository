/*
Program: 05 - replacement
Difficulty: Medium
Feature: RegExp Duplicate Named Groups
Edition: ES2025
Concept: replacement
What you will learn:
Reuse a capture name in mutually exclusive alternatives and read the matched branch. Focus: replacement.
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
    console.log("ab".replace(new RegExp("(?<x>a)|(?<x>b)", "g"), "[$<x>]"));
} else {
    console.log(
        "SKIP: RegExp Duplicate Named Groups is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

[a][b]

Unsupported runtime output:
SKIP: RegExp Duplicate Named Groups is not supported by this runtime
*/
