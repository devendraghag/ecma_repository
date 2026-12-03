/*
Program: 10 - shared counter
Difficulty: Real-world / Interview
Feature: SharedArrayBuffer
Edition: ES2017
Concept: shared counter
What you will learn:
Share backing storage between views; cross-agent communication additionally requires host workers. Focus: shared counter.
*/

if (typeof SharedArrayBuffer === "function") {
    const a = new Int32Array(new SharedArrayBuffer(4));
    Atomics.add(a, 0, 1);
    Atomics.add(a, 0, 1);
    console.log(Atomics.load(a, 0));
} else {
    console.log("SKIP: SharedArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

2

Unsupported runtime output:
SKIP: SharedArrayBuffer is not supported by this runtime
*/
