/*
Program: 02 - promises
Difficulty: Easy
Feature: Array fromAsync
Edition: ES2026
Concept: promises
What you will learn:
Collect async iterables, sync iterables, or array-like values into an awaited array. Focus: promises.
*/

async function main() {
    if (typeof Array.fromAsync === "function") {
        console.log(
            (
                await Array.fromAsync([Promise.resolve(1), Promise.resolve(2)])
            ).join(",")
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

1,2

Unsupported runtime output:
SKIP: Array fromAsync is not supported by this runtime
*/
