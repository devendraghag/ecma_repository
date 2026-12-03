/*
Program: 10 - notify and lockfree predicate
Difficulty: Real-world / Interview
Feature: Atomics
Edition: ES2017
Concept: notify and lockfree predicate
What you will learn:
Perform atomic integer operations on shared memory and use nonblocking timeout checks. Focus: notify and lockfree predicate.
*/

if (typeof SharedArrayBuffer === "function" && typeof Atomics === "object") {
    const a = new Int32Array(new SharedArrayBuffer(4));
    console.log(Atomics.notify(a, 0), typeof Atomics.isLockFree(4));
} else {
    console.log("SKIP: Atomics is not supported by this runtime");
}
/*
Expected Output (when supported):

0 boolean

Unsupported runtime output:
SKIP: Atomics is not supported by this runtime
*/
