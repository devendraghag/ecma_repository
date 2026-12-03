/*
Program: 01 - create
Difficulty: Easy
Feature: Growable SharedArrayBuffer
Edition: ES2024
Concept: create
What you will learn:
Grow shared memory and observe length tracking without allowing shrinkage. Focus: create.
*/

if (
    typeof SharedArrayBuffer === "function" &&
    typeof SharedArrayBuffer.prototype.grow === "function"
) {
    const b = new SharedArrayBuffer(4, { maxByteLength: 8 });
    console.log(b.growable, b.maxByteLength);
} else {
    console.log(
        "SKIP: Growable SharedArrayBuffer is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

true 8

Unsupported runtime output:
SKIP: Growable SharedArrayBuffer is not supported by this runtime
*/
