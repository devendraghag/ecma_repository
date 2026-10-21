/*
Program: 08 - same size
Difficulty: Hard
Feature: Growable SharedArrayBuffer
Edition: ES2024
Concept: same size
What you will learn:
Grow shared memory and observe length tracking without allowing shrinkage. Focus: same size.
*/

if (
    typeof SharedArrayBuffer === "function" &&
    typeof SharedArrayBuffer.prototype.grow === "function"
) {
    const b = new SharedArrayBuffer(4, { maxByteLength: 8 });
    b.grow(4);
    console.log(b.byteLength);
} else {
    console.log(
        "SKIP: Growable SharedArrayBuffer is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

4

Unsupported runtime output:
SKIP: Growable SharedArrayBuffer is not supported by this runtime
*/
