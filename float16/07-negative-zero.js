/*
Program: 07 - negative zero
Difficulty: Hard
Feature: Float16 Numeric APIs
Edition: ES2025
Concept: negative zero
What you will learn:
Store half-precision floats and use matching DataView and Math operations. Focus: negative zero.
*/

if (
    typeof Float16Array === "function" &&
    typeof Math.f16round === "function" &&
    typeof DataView.prototype.getFloat16 === "function"
) {
    console.log(Object.is(Math.f16round(-0), -0));
} else {
    console.log("SKIP: Float16 Numeric APIs is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Float16 Numeric APIs is not supported by this runtime
*/
