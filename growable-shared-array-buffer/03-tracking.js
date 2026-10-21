/*
Program: 03 - tracking
Difficulty: Easy
Feature: Growable SharedArrayBuffer
Edition: ES2024
Concept: tracking
What you will learn:
Grow shared memory and observe length tracking without allowing shrinkage. Focus: tracking.
*/

if (
    typeof SharedArrayBuffer === "function" &&
    typeof SharedArrayBuffer.prototype.grow === "function"
) {
    const b = new SharedArrayBuffer(4, { maxByteLength: 8 });
    const a = new Uint8Array(b);
    b.grow(8);
    console.log(a.length);
} else {
    console.log(
        "SKIP: Growable SharedArrayBuffer is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

8

Unsupported runtime output:
SKIP: Growable SharedArrayBuffer is not supported by this runtime
*/
