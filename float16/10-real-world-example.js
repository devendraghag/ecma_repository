/*
Program: 10 - sensor batch
Difficulty: Real-world / Interview
Feature: Float16 Numeric APIs
Edition: ES2025
Concept: sensor batch
What you will learn:
Store half-precision floats and use matching DataView and Math operations. Focus: sensor batch.
*/

if (
    typeof Float16Array === "function" &&
    typeof Math.f16round === "function" &&
    typeof DataView.prototype.getFloat16 === "function"
) {
    const a = new Float16Array([1.5, 2.5, 3.5]);
    console.log(a.reduce((sum, n) => sum + n, 0));
} else {
    console.log("SKIP: Float16 Numeric APIs is not supported by this runtime");
}
/*
Expected Output (when supported):

7.5

Unsupported runtime output:
SKIP: Float16 Numeric APIs is not supported by this runtime
*/
