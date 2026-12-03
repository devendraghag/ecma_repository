/*
Program: 01 - create
Difficulty: Easy
Feature: Float16 Numeric APIs
Edition: ES2025
Concept: create
What you will learn:
Store half-precision floats and use matching DataView and Math operations. Focus: create.
*/

if (
    typeof Float16Array === "function" &&
    typeof Math.f16round === "function" &&
    typeof DataView.prototype.getFloat16 === "function"
) {
    console.log(new Float16Array([1.5])[0]);
} else {
    console.log("SKIP: Float16 Numeric APIs is not supported by this runtime");
}
/*
Expected Output (when supported):

1.5

Unsupported runtime output:
SKIP: Float16 Numeric APIs is not supported by this runtime
*/
