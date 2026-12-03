/*
Program: 01 - create
Difficulty: Easy
Feature: Resizable ArrayBuffer
Edition: ES2024
Concept: create
What you will learn:
Resize backing storage and compare fixed-length with length-tracking views. Focus: create.
*/

if (typeof ArrayBuffer.prototype.resize === "function") {
    const b = new ArrayBuffer(4, { maxByteLength: 8 });
    console.log(b.resizable, b.byteLength, b.maxByteLength);
} else {
    console.log("SKIP: Resizable ArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

true 4 8

Unsupported runtime output:
SKIP: Resizable ArrayBuffer is not supported by this runtime
*/
