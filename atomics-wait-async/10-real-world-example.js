/*
Program: 10 - signal workflow
Difficulty: Real-world / Interview
Feature: Atomics waitAsync
Edition: ES2024
Concept: signal workflow
What you will learn:
Wait without blocking, distinguishing immediate outcomes from promise-backed waits. Focus: signal workflow.
*/

async function main() {
    if (
        typeof SharedArrayBuffer === "function" &&
        typeof Atomics.waitAsync === "function"
    ) {
        const a = new Int32Array(new SharedArrayBuffer(4));
        const ready = Atomics.waitAsync(a, 0, 0);
        Atomics.store(a, 0, 1);
        Atomics.notify(a, 0);
        await ready.value;
        console.log("READY:" + Atomics.load(a, 0));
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

READY:1

Unsupported runtime output:
SKIP: Atomics waitAsync is not supported by this runtime
*/
