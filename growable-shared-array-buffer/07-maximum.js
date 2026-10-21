/*
Program: 07 - maximum
Difficulty: Hard
Feature: Growable SharedArrayBuffer
Edition: ES2024
Concept: maximum
What you will learn:
Grow shared memory and observe length tracking without allowing shrinkage. Focus: maximum.
*/

if (
    typeof SharedArrayBuffer === "function" &&
    typeof SharedArrayBuffer.prototype.grow === "function"
) {
    const b = new SharedArrayBuffer(4, { maxByteLength: 8 });
    try {
        b.grow(9);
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
