/*
Program: 07 - bitwise
Difficulty: Hard
Feature: Atomics
Edition: ES2017
Concept: bitwise
What you will learn:
Perform atomic integer operations on shared memory and use nonblocking timeout checks. Focus: bitwise.
*/

if (typeof SharedArrayBuffer === "function" && typeof Atomics === "object") {
    const a = new Int32Array(new SharedArrayBuffer(4));
    a[0] = 3;
    Atomics.and(a, 0, 1);
    Atomics.or(a, 0, 4);
    Atomics.xor(a, 0, 1);
    console.log(a[0]);
} else {
    console.log("SKIP: Atomics is not supported by this runtime");
}
/*
Expected Output (when supported):

4

Unsupported runtime output:
SKIP: Atomics is not supported by this runtime
*/
