/*
Program: 06 - async mapper
Difficulty: Medium
Feature: Array fromAsync
Edition: ES2026
Concept: async mapper
What you will learn:
Collect async iterables, sync iterables, or array-like values into an awaited array. Focus: async mapper.
*/

async function main() {
    if (typeof Array.fromAsync === "function") {
        console.log(
            (await Array.fromAsync([1, 2], async (n) => n * 2)).join(",")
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

2,4

Unsupported runtime output:
SKIP: Array fromAsync is not supported by this runtime
*/
