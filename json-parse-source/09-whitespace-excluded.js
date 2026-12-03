/*
Program: 09 - whitespace excluded
Difficulty: Hard
Feature: JSON parse Source Access
Edition: ES2026
Concept: whitespace excluded
What you will learn:
Read original primitive source text in the reviver context to avoid losing large integer digits. Focus: whitespace excluded.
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
    JSON.parse(" 42 ", (k, v, c) => {
        console.log(c.source);
        return v;
    });
} else {
    console.log(
        "SKIP: JSON parse Source Access is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

42

Unsupported runtime output:
SKIP: JSON parse Source Access is not supported by this runtime
*/
