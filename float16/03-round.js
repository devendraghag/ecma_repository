/*
Program: 03 - round
Difficulty: Easy
Feature: Float16 Numeric APIs
Edition: ES2025
Concept: round
What you will learn:
Store half-precision floats and use matching DataView and Math operations. Focus: round.
*/

if (
    typeof Float16Array === "function" &&
    typeof Math.f16round === "function" &&
    typeof DataView.prototype.getFloat16 === "function"
) {
    console.log(Math.f16round(1.5));
} else {
    console.log("SKIP: Float16 Numeric APIs is not supported by this runtime");
}
/*
Expected Output (when supported):

1.5

Unsupported runtime output:
SKIP: Float16 Numeric APIs is not supported by this runtime
*/
