/*
Program: 10 - packet capacity
Difficulty: Real-world / Interview
Feature: Resizable ArrayBuffer
Edition: ES2024
Concept: packet capacity
What you will learn:
Resize backing storage and compare fixed-length with length-tracking views. Focus: packet capacity.
*/

if (typeof ArrayBuffer.prototype.resize === "function") {
    const b = new ArrayBuffer(2, { maxByteLength: 8 });
    const a = new Uint8Array(b);
    a.set([1, 2]);
    b.resize(4);
    a.set([3, 4], 2);
    console.log(a.join(","));
} else {
    console.log("SKIP: Resizable ArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

1,2,3,4

Unsupported runtime output:
SKIP: Resizable ArrayBuffer is not supported by this runtime
*/
