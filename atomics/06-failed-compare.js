/*
Program: 06 - failed compare
Difficulty: Medium
Feature: Atomics
Edition: ES2017
Concept: failed compare
What you will learn:
Perform atomic integer operations on shared memory and use nonblocking timeout checks. Focus: failed compare.
*/

if (typeof SharedArrayBuffer === "function" && typeof Atomics === "object") {
    const a = new Int32Array(new SharedArrayBuffer(4));
    a[0] = 1;
    console.log(Atomics.compareExchange(a, 0, 0, 7), a[0]);
} else {
    console.log("SKIP: Atomics is not supported by this runtime");
}
/*
Expected Output (when supported):

1 1

Unsupported runtime output:
SKIP: Atomics is not supported by this runtime
*/
