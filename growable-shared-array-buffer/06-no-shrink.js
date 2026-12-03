/*
Program: 06 - no shrink
Difficulty: Medium
Feature: Growable SharedArrayBuffer
Edition: ES2024
Concept: no shrink
What you will learn:
Grow shared memory and observe length tracking without allowing shrinkage. Focus: no shrink.
*/

if (
    typeof SharedArrayBuffer === "function" &&
    typeof SharedArrayBuffer.prototype.grow === "function"
) {
    const b = new SharedArrayBuffer(4, { maxByteLength: 8 });
    try {
        b.grow(2);
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log(
        "SKIP: Growable SharedArrayBuffer is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

RangeError

Unsupported runtime output:
SKIP: Growable SharedArrayBuffer is not supported by this runtime
*/
