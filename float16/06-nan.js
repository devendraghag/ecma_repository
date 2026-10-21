/*
Program: 06 - NaN
Difficulty: Medium
Feature: Float16 Numeric APIs
Edition: ES2025
Concept: NaN
What you will learn:
Store half-precision floats and use matching DataView and Math operations. Focus: NaN.
*/

if (
    typeof Float16Array === "function" &&
    typeof Math.f16round === "function" &&
    typeof DataView.prototype.getFloat16 === "function"
) {
    console.log(Number.isNaN(Math.f16round(NaN)));
} else {
    console.log("SKIP: Float16 Numeric APIs is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Float16 Numeric APIs is not supported by this runtime
*/
