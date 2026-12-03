/*
Program: 06 - store notify
Difficulty: Medium
Feature: Atomics waitAsync
Edition: ES2024
Concept: store notify
What you will learn:
Wait without blocking, distinguishing immediate outcomes from promise-backed waits. Focus: store notify.
*/

async function main() {
    if (
        typeof SharedArrayBuffer === "function" &&
        typeof Atomics.waitAsync === "function"
    ) {
        const a = new Int32Array(new SharedArrayBuffer(4));
        const r = Atomics.waitAsync(a, 0, 0);
        Atomics.store(a, 0, 7);
        Atomics.notify(a, 0);
        console.log(await r.value, Atomics.load(a, 0));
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

ok 7

Unsupported runtime output:
SKIP: Atomics waitAsync is not supported by this runtime
*/
