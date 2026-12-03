/*
Program: 09 - bigint view
Difficulty: Hard
Feature: Atomics waitAsync
Edition: ES2024
Concept: bigint view
What you will learn:
Wait without blocking, distinguishing immediate outcomes from promise-backed waits. Focus: bigint view.
*/

async function main() {
    if (
        typeof SharedArrayBuffer === "function" &&
        typeof Atomics.waitAsync === "function"
    ) {
        const a = new BigInt64Array(new SharedArrayBuffer(8));
        console.log(Atomics.waitAsync(a, 0, 1n).value);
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

not-equal

Unsupported runtime output:
SKIP: Atomics waitAsync is not supported by this runtime
*/
