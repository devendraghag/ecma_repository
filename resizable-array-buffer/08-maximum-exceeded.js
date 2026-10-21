/*
Program: 08 - maximum exceeded
Difficulty: Hard
Feature: Resizable ArrayBuffer
Edition: ES2024
Concept: maximum exceeded
What you will learn:
Resize backing storage and compare fixed-length with length-tracking views. Focus: maximum exceeded.
*/

if (typeof ArrayBuffer.prototype.resize === "function") {
    const b = new ArrayBuffer(4, { maxByteLength: 8 });
    try {
        b.resize(9);
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log("SKIP: Resizable ArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

RangeError

Unsupported runtime output:
SKIP: Resizable ArrayBuffer is not supported by this runtime
*/
