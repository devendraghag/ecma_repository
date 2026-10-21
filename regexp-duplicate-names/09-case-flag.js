/*
Program: 09 - case flag
Difficulty: Hard
Feature: RegExp Duplicate Named Groups
Edition: ES2025
Concept: case flag
What you will learn:
Reuse a capture name in mutually exclusive alternatives and read the matched branch. Focus: case flag.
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
    console.log(new RegExp("(?<x>a)|(?<x>b)", "i").exec("B").groups.x);
} else {
    console.log(
        "SKIP: RegExp Duplicate Named Groups is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

B

Unsupported runtime output:
SKIP: RegExp Duplicate Named Groups is not supported by this runtime
*/
