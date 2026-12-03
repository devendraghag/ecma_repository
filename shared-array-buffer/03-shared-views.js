/*
Program: 03 - shared views
Difficulty: Easy
Feature: SharedArrayBuffer
Edition: ES2017
Concept: shared views
What you will learn:
Share backing storage between views; cross-agent communication additionally requires host workers. Focus: shared views.
*/

if (typeof SharedArrayBuffer === "function") {
    const b = new SharedArrayBuffer(4);
    const a = new Int32Array(b),
        x = new Int32Array(b);
    a[0] = 7;
    console.log(x[0]);
} else {
    console.log("SKIP: SharedArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

7

Unsupported runtime output:
SKIP: SharedArrayBuffer is not supported by this runtime
*/
