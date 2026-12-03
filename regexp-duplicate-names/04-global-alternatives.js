/*
Program: 04 - global alternatives
Difficulty: Medium
Feature: RegExp Duplicate Named Groups
Edition: ES2025
Concept: global alternatives
What you will learn:
Reuse a capture name in mutually exclusive alternatives and read the matched branch. Focus: global alternatives.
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
        [..."ab".matchAll(new RegExp("(?<x>a)|(?<x>b)", "g"))]
            .map((m) => m.groups.x)
            .join(",")
    );
} else {
    console.log(
        "SKIP: RegExp Duplicate Named Groups is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

a,b

Unsupported runtime output:
SKIP: RegExp Duplicate Named Groups is not supported by this runtime
*/
