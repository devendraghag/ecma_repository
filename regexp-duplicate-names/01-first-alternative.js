/*
Program: 01 - first alternative
Difficulty: Easy
Feature: RegExp Duplicate Named Groups
Edition: ES2025
Concept: first alternative
What you will learn:
Reuse a capture name in mutually exclusive alternatives and read the matched branch. Focus: first alternative.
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
    const p = new RegExp("(?<x>a)|(?<x>b)");
    console.log(p.exec("a").groups.x);
} else {
    console.log(
        "SKIP: RegExp Duplicate Named Groups is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

a

Unsupported runtime output:
SKIP: RegExp Duplicate Named Groups is not supported by this runtime
*/
