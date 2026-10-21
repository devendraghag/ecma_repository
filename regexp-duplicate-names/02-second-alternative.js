/*
Program: 02 - second alternative
Difficulty: Easy
Feature: RegExp Duplicate Named Groups
Edition: ES2025
Concept: second alternative
What you will learn:
Reuse a capture name in mutually exclusive alternatives and read the matched branch. Focus: second alternative.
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
    console.log(p.exec("b").groups.x);
} else {
    console.log(
        "SKIP: RegExp Duplicate Named Groups is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

b

Unsupported runtime output:
SKIP: RegExp Duplicate Named Groups is not supported by this runtime
*/
