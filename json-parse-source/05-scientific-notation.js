/*
Program: 05 - scientific notation
Difficulty: Medium
Feature: JSON parse Source Access
Edition: ES2026
Concept: scientific notation
What you will learn:
Read original primitive source text in the reviver context to avoid losing large integer digits. Focus: scientific notation.
*/

if (
    (() => {
        let supported = false;
        JSON.parse("1", (k, v, c) => {
            supported = !!c && c.source === "1";
            return v;
        });
        return supported;
    })()
) {
    JSON.parse("1e3", (k, v, context) => {
        console.log(v, context.source);
        return v;
    });
} else {
    console.log(
        "SKIP: JSON parse Source Access is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

1000 1e3

Unsupported runtime output:
SKIP: JSON parse Source Access is not supported by this runtime
*/
