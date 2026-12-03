/*
Program: 05 - overflow
Difficulty: Medium
Feature: Float16 Numeric APIs
Edition: ES2025
Concept: overflow
What you will learn:
Store half-precision floats and use matching DataView and Math operations. Focus: overflow.
*/

if (
    typeof Float16Array === "function" &&
    typeof Math.f16round === "function" &&
    typeof DataView.prototype.getFloat16 === "function"
) {
    console.log(Math.f16round(100000));
} else {
    console.log("SKIP: Float16 Numeric APIs is not supported by this runtime");
}
/*
Expected Output (when supported):

Infinity

Unsupported runtime output:
SKIP: Float16 Numeric APIs is not supported by this runtime
*/
