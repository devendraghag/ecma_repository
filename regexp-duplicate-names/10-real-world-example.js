/*
Program: 10 - alternate ID formats
Difficulty: Real-world / Interview
Feature: RegExp Duplicate Named Groups
Edition: ES2025
Concept: alternate ID formats
What you will learn:
Reuse a capture name in mutually exclusive alternatives and read the matched branch. Focus: alternate ID formats.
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
    const p = new RegExp("^(?:ORD-(?<id>[0-9]+)|(?<id>[0-9]+)-ORD)$");
    console.log(p.exec("42-ORD").groups.id);
} else {
    console.log(
        "SKIP: RegExp Duplicate Named Groups is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

42

Unsupported runtime output:
SKIP: RegExp Duplicate Named Groups is not supported by this runtime
*/
