/*
Program: 09 - atomic store load
Difficulty: Hard
Feature: SharedArrayBuffer
Edition: ES2017
Concept: atomic store load
What you will learn:
Share backing storage between views; cross-agent communication additionally requires host workers. Focus: atomic store load.
*/

if (typeof SharedArrayBuffer === "function") {
    const a = new Int32Array(new SharedArrayBuffer(4));
    Atomics.store(a, 0, 42);
    console.log(Atomics.load(a, 0));
} else {
    console.log("SKIP: SharedArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

42

Unsupported runtime output:
SKIP: SharedArrayBuffer is not supported by this runtime
*/
