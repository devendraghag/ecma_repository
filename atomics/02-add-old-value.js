/*
Program: 02 - add old value
Difficulty: Easy
Feature: Atomics
Edition: ES2017
Concept: add old value
What you will learn:
Perform atomic integer operations on shared memory and use nonblocking timeout checks. Focus: add old value.
*/

if (typeof SharedArrayBuffer === "function" && typeof Atomics === "object") {
    const a = new Int32Array(new SharedArrayBuffer(4));
    a[0] = 5;
    console.log(Atomics.add(a, 0, 2), a[0]);
} else {
    console.log("SKIP: Atomics is not supported by this runtime");
}
/*
Expected Output (when supported):

5 7

Unsupported runtime output:
SKIP: Atomics is not supported by this runtime
*/
