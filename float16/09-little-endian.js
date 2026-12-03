/*
Program: 09 - little endian
Difficulty: Hard
Feature: Float16 Numeric APIs
Edition: ES2025
Concept: little endian
What you will learn:
Store half-precision floats and use matching DataView and Math operations. Focus: little endian.
*/

if (
    typeof Float16Array === "function" &&
    typeof Math.f16round === "function" &&
    typeof DataView.prototype.getFloat16 === "function"
) {
    const d = new DataView(new ArrayBuffer(2));
    d.setFloat16(0, 1.5, true);
    console.log([...new Uint8Array(d.buffer)].join(","));
} else {
    console.log("SKIP: Float16 Numeric APIs is not supported by this runtime");
}
/*
Expected Output (when supported):

0,62

Unsupported runtime output:
SKIP: Float16 Numeric APIs is not supported by this runtime
*/
