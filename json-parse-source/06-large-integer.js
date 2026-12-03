/*
Program: 06 - large integer
Difficulty: Medium
Feature: JSON parse Source Access
Edition: ES2026
Concept: large integer
What you will learn:
Read original primitive source text in the reviver context to avoid losing large integer digits. Focus: large integer.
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
    const n = JSON.parse("9007199254740993", (k, v, c) => BigInt(c.source));
    console.log(n.toString());
} else {
    console.log(
        "SKIP: JSON parse Source Access is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

9007199254740993

Unsupported runtime output:
SKIP: JSON parse Source Access is not supported by this runtime
*/
