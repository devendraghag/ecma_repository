/*
Program: 04 - precision
Difficulty: Medium
Feature: Float16 Numeric APIs
Edition: ES2025
Concept: precision
What you will learn:
Store half-precision floats and use matching DataView and Math operations. Focus: precision.
*/

if (
    typeof Float16Array === "function" &&
    typeof Math.f16round === "function" &&
    typeof DataView.prototype.getFloat16 === "function"
) {
    console.log(Math.f16round(0.1) === 0.1);
} else {
    console.log("SKIP: Float16 Numeric APIs is not supported by this runtime");
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: Float16 Numeric APIs is not supported by this runtime
*/
