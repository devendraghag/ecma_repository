/*
Program: 04 - null source
Difficulty: Medium
Feature: JSON parse Source Access
Edition: ES2026
Concept: null source
What you will learn:
Read original primitive source text in the reviver context to avoid losing large integer digits. Focus: null source.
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
    JSON.parse("null", (k, v, context) => {
        console.log(context.source);
        return v;
    });
} else {
    console.log(
        "SKIP: JSON parse Source Access is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

null

Unsupported runtime output:
SKIP: JSON parse Source Access is not supported by this runtime
*/
