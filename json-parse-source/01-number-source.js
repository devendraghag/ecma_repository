/*
Program: 01 - number source
Difficulty: Easy
Feature: JSON parse Source Access
Edition: ES2026
Concept: number source
What you will learn:
Read original primitive source text in the reviver context to avoid losing large integer digits. Focus: number source.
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
    JSON.parse("42", (k, v, context) => {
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

42

Unsupported runtime output:
SKIP: JSON parse Source Access is not supported by this runtime
*/
