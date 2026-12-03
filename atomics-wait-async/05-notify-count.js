/*
Program: 05 - notify count
Difficulty: Medium
Feature: Atomics waitAsync
Edition: ES2024
Concept: notify count
What you will learn:
Wait without blocking, distinguishing immediate outcomes from promise-backed waits. Focus: notify count.
*/

async function main() {
    if (
        typeof SharedArrayBuffer === "function" &&
        typeof Atomics.waitAsync === "function"
    ) {
        const a = new Int32Array(new SharedArrayBuffer(4));
        const r = Atomics.waitAsync(a, 0, 0);
        console.log(Atomics.notify(a, 0, 1));
        console.log(await r.value);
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

1
ok

Unsupported runtime output:
SKIP: Atomics waitAsync is not supported by this runtime
*/
