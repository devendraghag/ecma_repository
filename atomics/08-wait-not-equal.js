/*
Program: 08 - wait not equal
Difficulty: Hard
Feature: Atomics
Edition: ES2017
Concept: wait not equal
What you will learn:
Perform atomic integer operations on shared memory and use nonblocking timeout checks. Focus: wait not equal.
*/

if (typeof SharedArrayBuffer === "function" && typeof Atomics === "object") {
    const a = new Int32Array(new SharedArrayBuffer(4));
    console.log(Atomics.wait(a, 0, 1, 0));
} else {
    console.log("SKIP: Atomics is not supported by this runtime");
}
/*
Expected Output (when supported):

not-equal

Unsupported runtime output:
SKIP: Atomics is not supported by this runtime
*/
