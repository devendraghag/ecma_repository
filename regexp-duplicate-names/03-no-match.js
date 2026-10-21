/*
Program: 03 - no match
Difficulty: Easy
Feature: RegExp Duplicate Named Groups
Edition: ES2025
Concept: no match
What you will learn:
Reuse a capture name in mutually exclusive alternatives and read the matched branch. Focus: no match.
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
    console.log(new RegExp("(?<x>a)|(?<x>b)").exec("c"));
} else {
    console.log(
        "SKIP: RegExp Duplicate Named Groups is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

null

Unsupported runtime output:
SKIP: RegExp Duplicate Named Groups is not supported by this runtime
*/
