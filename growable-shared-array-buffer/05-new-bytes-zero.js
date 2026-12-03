/*
Program: 05 - new bytes zero
Difficulty: Medium
Feature: Growable SharedArrayBuffer
Edition: ES2024
Concept: new bytes zero
What you will learn:
Grow shared memory and observe length tracking without allowing shrinkage. Focus: new bytes zero.
*/

if (
    typeof SharedArrayBuffer === "function" &&
    typeof SharedArrayBuffer.prototype.grow === "function"
) {
    const b = new SharedArrayBuffer(2, { maxByteLength: 4 });
    new Uint8Array(b).set([1, 2]);
    b.grow(4);
    console.log(new Uint8Array(b).join(","));
} else {
    console.log(
        "SKIP: Growable SharedArrayBuffer is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

1,2,0,0

Unsupported runtime output:
SKIP: Growable SharedArrayBuffer is not supported by this runtime
*/
