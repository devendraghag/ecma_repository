/*
Program: 04 - fixed view
Difficulty: Medium
Feature: Growable SharedArrayBuffer
Edition: ES2024
Concept: fixed view
What you will learn:
Grow shared memory and observe length tracking without allowing shrinkage. Focus: fixed view.
*/

if (
    typeof SharedArrayBuffer === "function" &&
    typeof SharedArrayBuffer.prototype.grow === "function"
) {
    const b = new SharedArrayBuffer(4, { maxByteLength: 8 });
    const a = new Uint8Array(b, 0, 2);
    b.grow(8);
    console.log(a.length);
} else {
    console.log(
        "SKIP: Growable SharedArrayBuffer is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

2

Unsupported runtime output:
SKIP: Growable SharedArrayBuffer is not supported by this runtime
*/
