/*
Program: 03 - zero new bytes
Difficulty: Easy
Feature: Resizable ArrayBuffer
Edition: ES2024
Concept: zero new bytes
What you will learn:
Resize backing storage and compare fixed-length with length-tracking views. Focus: zero new bytes.
*/

if (typeof ArrayBuffer.prototype.resize === "function") {
    const b = new ArrayBuffer(2, { maxByteLength: 4 });
    new Uint8Array(b).set([7, 8]);
    b.resize(4);
    console.log(new Uint8Array(b).join(","));
} else {
    console.log("SKIP: Resizable ArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

7,8,0,0

Unsupported runtime output:
SKIP: Resizable ArrayBuffer is not supported by this runtime
*/
