/*
Program: 05 - array like
Difficulty: Medium
Feature: Array fromAsync
Edition: ES2026
Concept: array like
What you will learn:
Collect async iterables, sync iterables, or array-like values into an awaited array. Focus: array like.
*/

async function main() {
    if (typeof Array.fromAsync === "function") {
        console.log(
            (await Array.fromAsync({ 0: "A", 1: "B", length: 2 })).join(",")
        );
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

A,B

Unsupported runtime output:
SKIP: Array fromAsync is not supported by this runtime
*/
