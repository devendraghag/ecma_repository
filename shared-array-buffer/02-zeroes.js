/*
Program: 02 - zeroes
Difficulty: Easy
Feature: SharedArrayBuffer
Edition: ES2017
Concept: zeroes
What you will learn:
Share backing storage between views; cross-agent communication additionally requires host workers. Focus: zeroes.
*/

if (typeof SharedArrayBuffer === "function") {
    console.log(new Int32Array(new SharedArrayBuffer(8)).join(","));
} else {
    console.log("SKIP: SharedArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

0,0

Unsupported runtime output:
SKIP: SharedArrayBuffer is not supported by this runtime
*/
