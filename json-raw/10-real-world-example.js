/*
Program: 10 - BigInt replacer
Difficulty: Real-world / Interview
Feature: Raw JSON
Edition: ES2026
Concept: BigInt replacer
What you will learn:
Embed validated primitive JSON text into serialization without number precision loss. Focus: BigInt replacer.
*/

if (
    typeof JSON.rawJSON === "function" &&
    typeof JSON.isRawJSON === "function"
) {
    console.log(
        JSON.stringify({ id: 9007199254740993n }, (k, v) =>
            typeof v === "bigint" ? JSON.rawJSON(v.toString()) : v
        )
    );
} else {
    console.log("SKIP: Raw JSON is not supported by this runtime");
}
/*
Expected Output (when supported):

{"id":9007199254740993}

Unsupported runtime output:
SKIP: Raw JSON is not supported by this runtime
*/
