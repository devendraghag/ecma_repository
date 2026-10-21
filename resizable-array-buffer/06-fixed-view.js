/*
Program: 06 - fixed view
Difficulty: Medium
Feature: Resizable ArrayBuffer
Edition: ES2024
Concept: fixed view
What you will learn:
Resize backing storage and compare fixed-length with length-tracking views. Focus: fixed view.
*/

if (typeof ArrayBuffer.prototype.resize === "function") {
    const b = new ArrayBuffer(4, { maxByteLength: 8 });
    const a = new Uint8Array(b, 0, 2);
    b.resize(8);
    console.log(a.length);
} else {
    console.log("SKIP: Resizable ArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

2

Unsupported runtime output:
SKIP: Resizable ArrayBuffer is not supported by this runtime
*/
