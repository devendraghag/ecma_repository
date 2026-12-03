/*
Program: 08 - empty
Difficulty: Hard
Feature: Array fromAsync
Edition: ES2026
Concept: empty
What you will learn:
Collect async iterables, sync iterables, or array-like values into an awaited array. Focus: empty.
*/

async function main() {
    if (typeof Array.fromAsync === "function") {
        console.log((await Array.fromAsync([])).length);
    } else {
        console.log("SKIP: Array fromAsync is not supported by this runtime");
    }
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output (when supported):

0

Unsupported runtime output:
SKIP: Array fromAsync is not supported by this runtime
*/
