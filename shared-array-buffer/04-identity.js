/*
Program: 04 - identity
Difficulty: Medium
Feature: SharedArrayBuffer
Edition: ES2017
Concept: identity
What you will learn:
Share backing storage between views; cross-agent communication additionally requires host workers. Focus: identity.
*/

if (typeof SharedArrayBuffer === "function") {
    const b = new SharedArrayBuffer(4);
    console.log(new Int32Array(b).buffer === b);
} else {
    console.log("SKIP: SharedArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: SharedArrayBuffer is not supported by this runtime
*/
