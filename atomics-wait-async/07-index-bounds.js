/*
Program: 07 - index bounds
Difficulty: Hard
Feature: Atomics waitAsync
Edition: ES2024
Concept: index bounds
What you will learn:
Wait without blocking, distinguishing immediate outcomes from promise-backed waits. Focus: index bounds.
*/

async function main() {
    if (
        typeof SharedArrayBuffer === "function" &&
        typeof Atomics.waitAsync === "function"
    ) {
        try {
            Atomics.waitAsync(new Int32Array(new SharedArrayBuffer(4)), 2, 0);
        } catch (e) {
            console.log(e.name);
        }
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

RangeError

Unsupported runtime output:
SKIP: Atomics waitAsync is not supported by this runtime
*/
