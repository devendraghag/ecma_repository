/*
Program: 09 - wait timeout
Difficulty: Hard
Feature: Atomics
Edition: ES2017
Concept: wait timeout
What you will learn:
Perform atomic integer operations on shared memory and use nonblocking timeout checks. Focus: wait timeout.
*/

if (typeof SharedArrayBuffer === "function" && typeof Atomics === "object") {
    const a = new Int32Array(new SharedArrayBuffer(4));
    console.log(Atomics.wait(a, 0, 0, 0));
} else {
    console.log("SKIP: Atomics is not supported by this runtime");
}
/*
Expected Output (when supported):

timed-out

Unsupported runtime output:
SKIP: Atomics is not supported by this runtime
*/
