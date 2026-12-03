/*
Program: 08 - wrong view
Difficulty: Hard
Feature: Atomics waitAsync
Edition: ES2024
Concept: wrong view
What you will learn:
Wait without blocking, distinguishing immediate outcomes from promise-backed waits. Focus: wrong view.
*/

async function main() {
    if (
        typeof SharedArrayBuffer === "function" &&
        typeof Atomics.waitAsync === "function"
    ) {
        try {
            Atomics.waitAsync(new Uint8Array(new SharedArrayBuffer(4)), 0, 0);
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

TypeError

Unsupported runtime output:
SKIP: Atomics waitAsync is not supported by this runtime
*/
