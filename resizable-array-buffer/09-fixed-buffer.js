/*
Program: 09 - fixed buffer
Difficulty: Hard
Feature: Resizable ArrayBuffer
Edition: ES2024
Concept: fixed buffer
What you will learn:
Resize backing storage and compare fixed-length with length-tracking views. Focus: fixed buffer.
*/

if (typeof ArrayBuffer.prototype.resize === "function") {
    const b = new ArrayBuffer(4);
    console.log(b.resizable);
    try {
        b.resize(8);
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log("SKIP: Resizable ArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

false
TypeError

Unsupported runtime output:
SKIP: Resizable ArrayBuffer is not supported by this runtime
*/
