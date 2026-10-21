/*
Program: 04 - string
Difficulty: Medium
Feature: Array fromAsync
Edition: ES2026
Concept: string
What you will learn:
Collect async iterables, sync iterables, or array-like values into an awaited array. Focus: string.
*/

async function main() {
    if (typeof Array.fromAsync === "function") {
        console.log((await Array.fromAsync("ABC")).join(","));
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

A,B,C

Unsupported runtime output:
SKIP: Array fromAsync is not supported by this runtime
*/
