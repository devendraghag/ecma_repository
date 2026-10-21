/*
Program: 06 - indices
Difficulty: Medium
Feature: RegExp Duplicate Named Groups
Edition: ES2025
Concept: indices
What you will learn:
Reuse a capture name in mutually exclusive alternatives and read the matched branch. Focus: indices.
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
    console.log(
        JSON.stringify(
            new RegExp("(?<x>a)|(?<x>b)", "d").exec("b").indices.groups.x
        )
    );
} else {
    console.log(
        "SKIP: RegExp Duplicate Named Groups is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

[0,1]

Unsupported runtime output:
SKIP: RegExp Duplicate Named Groups is not supported by this runtime
*/
