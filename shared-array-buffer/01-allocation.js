/*
Program: 01 - allocation
Difficulty: Easy
Feature: SharedArrayBuffer
Edition: ES2017
Concept: allocation
What you will learn:
Share backing storage between views; cross-agent communication additionally requires host workers. Focus: allocation.
*/

if (typeof SharedArrayBuffer === "function") {
    console.log(new SharedArrayBuffer(8).byteLength);
} else {
    console.log("SKIP: SharedArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

8

Unsupported runtime output:
SKIP: SharedArrayBuffer is not supported by this runtime
*/
