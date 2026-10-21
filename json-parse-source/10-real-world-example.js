/*
Program: 10 - precise ID field
Difficulty: Real-world / Interview
Feature: JSON parse Source Access
Edition: ES2026
Concept: precise ID field
What you will learn:
Read original primitive source text in the reviver context to avoid losing large integer digits. Focus: precise ID field.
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
    const x = JSON.parse('{"id":9007199254740993}', (k, v, c) =>
        k === "id" ? BigInt(c.source) : v
    );
    console.log(x.id.toString());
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
