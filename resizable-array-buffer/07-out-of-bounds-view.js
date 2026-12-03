/*
Program: 07 - out of bounds view
Difficulty: Hard
Feature: Resizable ArrayBuffer
Edition: ES2024
Concept: out of bounds view
What you will learn:
Resize backing storage and compare fixed-length with length-tracking views. Focus: out of bounds view.
*/

if (typeof ArrayBuffer.prototype.resize === "function") {
    const b = new ArrayBuffer(4, { maxByteLength: 8 });
    const a = new Uint8Array(b, 0, 4);
    b.resize(2);
    console.log(a.length);
} else {
    console.log("SKIP: Resizable ArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

0

Unsupported runtime output:
SKIP: Resizable ArrayBuffer is not supported by this runtime
*/
