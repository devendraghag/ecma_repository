/*
Program: 02 - bytes
Difficulty: Easy
Feature: Float16 Numeric APIs
Edition: ES2025
Concept: bytes
What you will learn:
Store half-precision floats and use matching DataView and Math operations. Focus: bytes.
*/

if (
    typeof Float16Array === "function" &&
    typeof Math.f16round === "function" &&
    typeof DataView.prototype.getFloat16 === "function"
) {
    console.log(Float16Array.BYTES_PER_ELEMENT, new Float16Array(3).byteLength);
} else {
    console.log("SKIP: Float16 Numeric APIs is not supported by this runtime");
}
/*
Expected Output (when supported):

2 6

Unsupported runtime output:
SKIP: Float16 Numeric APIs is not supported by this runtime
*/
