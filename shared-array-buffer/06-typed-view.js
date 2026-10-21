/*
Program: 06 - typed view
Difficulty: Medium
Feature: SharedArrayBuffer
Edition: ES2017
Concept: typed view
What you will learn:
Share backing storage between views; cross-agent communication additionally requires host workers. Focus: typed view.
*/

if (typeof SharedArrayBuffer === "function") {
    console.log(ArrayBuffer.isView(new Int32Array(new SharedArrayBuffer(4))));
} else {
    console.log("SKIP: SharedArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: SharedArrayBuffer is not supported by this runtime
*/
