/*
Program: 07 - distinct from ArrayBuffer
Difficulty: Hard
Feature: SharedArrayBuffer
Edition: ES2017
Concept: distinct from ArrayBuffer
What you will learn:
Share backing storage between views; cross-agent communication additionally requires host workers. Focus: distinct from ArrayBuffer.
*/

if (typeof SharedArrayBuffer === "function") {
    console.log(new SharedArrayBuffer(4) instanceof ArrayBuffer);
} else {
    console.log("SKIP: SharedArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

false

Unsupported runtime output:
SKIP: SharedArrayBuffer is not supported by this runtime
*/
