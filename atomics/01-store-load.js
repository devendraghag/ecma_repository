/*
Program: 01 - store load
Difficulty: Easy
Feature: Atomics
Edition: ES2017
Concept: store load
What you will learn:
Perform atomic integer operations on shared memory and use nonblocking timeout checks. Focus: store load.
*/

if (typeof SharedArrayBuffer === "function" && typeof Atomics === "object") {
    const a = new Int32Array(new SharedArrayBuffer(4));
    console.log(Atomics.store(a, 0, 7), Atomics.load(a, 0));
} else {
    console.log("SKIP: Atomics is not supported by this runtime");
}
/*
Expected Output (when supported):

7 7

Unsupported runtime output:
SKIP: Atomics is not supported by this runtime
*/
