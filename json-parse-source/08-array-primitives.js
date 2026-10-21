/*
Program: 08 - array primitives
Difficulty: Hard
Feature: JSON parse Source Access
Edition: ES2026
Concept: array primitives
What you will learn:
Read original primitive source text in the reviver context to avoid losing large integer digits. Focus: array primitives.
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
    const sources = [];
    JSON.parse("[1,2]", (k, v, c) => {
        if (c.source) sources.push(c.source);
        return v;
    });
    console.log(sources.join(","));
} else {
    console.log(
        "SKIP: JSON parse Source Access is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

1,2

Unsupported runtime output:
SKIP: JSON parse Source Access is not supported by this runtime
*/
