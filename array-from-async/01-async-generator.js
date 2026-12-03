/*
Program: 01 - async generator
Difficulty: Easy
Feature: Array fromAsync
Edition: ES2026
Concept: async generator
What you will learn:
Collect async iterables, sync iterables, or array-like values into an awaited array. Focus: async generator.
*/

async function main() {
    if (typeof Array.fromAsync === "function") {
        async function* gen() {
            yield 1;
            yield 2;
        }
        console.log((await Array.fromAsync(gen())).join(","));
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

1,2

Unsupported runtime output:
SKIP: Array fromAsync is not supported by this runtime
*/
