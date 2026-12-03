/*
Program: 02 - zero timeout
Difficulty: Easy
Feature: Atomics waitAsync
Edition: ES2024
Concept: zero timeout
What you will learn:
Wait without blocking, distinguishing immediate outcomes from promise-backed waits. Focus: zero timeout.
*/

async function main() {
    if (
        typeof SharedArrayBuffer === "function" &&
        typeof Atomics.waitAsync === "function"
    ) {
        const a = new Int32Array(new SharedArrayBuffer(4));
        const r = Atomics.waitAsync(a, 0, 0, 0);
        console.log(r.async, r.value);
    } else {
        console.log("SKIP: Atomics waitAsync is not supported by this runtime");
    }
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output (when supported):

false timed-out

Unsupported runtime output:
SKIP: Atomics waitAsync is not supported by this runtime
*/
