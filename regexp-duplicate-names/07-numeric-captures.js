/*
Program: 07 - numeric captures
Difficulty: Hard
Feature: RegExp Duplicate Named Groups
Edition: ES2025
Concept: numeric captures
What you will learn:
Reuse a capture name in mutually exclusive alternatives and read the matched branch. Focus: numeric captures.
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
    const m = new RegExp("(?<x>a)|(?<x>b)").exec("b");
    console.log(m[1], m[2]);
} else {
    console.log(
        "SKIP: RegExp Duplicate Named Groups is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

undefined b

Unsupported runtime output:
SKIP: RegExp Duplicate Named Groups is not supported by this runtime
*/
