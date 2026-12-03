/*
Program: 05 - copy slice
Difficulty: Medium
Feature: SharedArrayBuffer
Edition: ES2017
Concept: copy slice
What you will learn:
Share backing storage between views; cross-agent communication additionally requires host workers. Focus: copy slice.
*/

if (typeof SharedArrayBuffer === "function") {
    const b = new SharedArrayBuffer(4);
    new Int32Array(b)[0] = 7;
    const copy = b.slice();
    new Int32Array(copy)[0] = 9;
    console.log(new Int32Array(b)[0]);
} else {
    console.log("SKIP: SharedArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

7

Unsupported runtime output:
SKIP: SharedArrayBuffer is not supported by this runtime
*/
