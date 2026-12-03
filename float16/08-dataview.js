/*
Program: 08 - DataView
Difficulty: Hard
Feature: Float16 Numeric APIs
Edition: ES2025
Concept: DataView
What you will learn:
Store half-precision floats and use matching DataView and Math operations. Focus: DataView.
*/

if (
    typeof Float16Array === "function" &&
    typeof Math.f16round === "function" &&
    typeof DataView.prototype.getFloat16 === "function"
) {
    const d = new DataView(new ArrayBuffer(2));
    d.setFloat16(0, 1.5);
    console.log(d.getFloat16(0));
} else {
    console.log("SKIP: Float16 Numeric APIs is not supported by this runtime");
}
/*
Expected Output (when supported):

1.5

Unsupported runtime output:
SKIP: Float16 Numeric APIs is not supported by this runtime
*/
