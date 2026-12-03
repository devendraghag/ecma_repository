/*
Program: 07 - mapper index
Difficulty: Hard
Feature: Array fromAsync
Edition: ES2026
Concept: mapper index
What you will learn:
Collect async iterables, sync iterables, or array-like values into an awaited array. Focus: mapper index.
*/

async function main() {
    if (typeof Array.fromAsync === "function") {
        console.log(
            (await Array.fromAsync([10, 20], (n, i) => n + i)).join(",")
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

10,21

Unsupported runtime output:
SKIP: Array fromAsync is not supported by this runtime
*/
