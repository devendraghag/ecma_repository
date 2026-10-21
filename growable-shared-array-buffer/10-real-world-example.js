/*
Program: 10 - atomic expanded counter
Difficulty: Real-world / Interview
Feature: Growable SharedArrayBuffer
Edition: ES2024
Concept: atomic expanded counter
What you will learn:
Grow shared memory and observe length tracking without allowing shrinkage. Focus: atomic expanded counter.
*/

if (
    typeof SharedArrayBuffer === "function" &&
    typeof SharedArrayBuffer.prototype.grow === "function"
) {
    const b = new SharedArrayBuffer(4, { maxByteLength: 8 });
    const a = new Int32Array(b);
    b.grow(8);
    Atomics.store(a, 1, 7);
    console.log(Atomics.load(a, 1));
} else {
    console.log(
        "SKIP: Growable SharedArrayBuffer is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

7

Unsupported runtime output:
SKIP: Growable SharedArrayBuffer is not supported by this runtime
*/
