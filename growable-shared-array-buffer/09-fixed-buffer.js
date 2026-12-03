/*
Program: 09 - fixed buffer
Difficulty: Hard
Feature: Growable SharedArrayBuffer
Edition: ES2024
Concept: fixed buffer
What you will learn:
Grow shared memory and observe length tracking without allowing shrinkage. Focus: fixed buffer.
*/

if (
    typeof SharedArrayBuffer === "function" &&
    typeof SharedArrayBuffer.prototype.grow === "function"
) {
    console.log(new SharedArrayBuffer(4).growable);
} else {
    console.log(
        "SKIP: Growable SharedArrayBuffer is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: Growable SharedArrayBuffer is not supported by this runtime
*/
