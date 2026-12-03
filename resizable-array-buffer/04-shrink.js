/*
Program: 04 - shrink
Difficulty: Medium
Feature: Resizable ArrayBuffer
Edition: ES2024
Concept: shrink
What you will learn:
Resize backing storage and compare fixed-length with length-tracking views. Focus: shrink.
*/

if (typeof ArrayBuffer.prototype.resize === "function") {
    const b = new ArrayBuffer(4, { maxByteLength: 8 });
    b.resize(2);
    console.log(b.byteLength);
} else {
    console.log("SKIP: Resizable ArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

2

Unsupported runtime output:
SKIP: Resizable ArrayBuffer is not supported by this runtime
*/
