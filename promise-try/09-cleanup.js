/*
Program: 09 - cleanup
Difficulty: Hard
Feature: Promise try
Edition: ES2025
Concept: cleanup
What you will learn:
Lift synchronous return values, throws, promises, and thenables into a promise. Focus: cleanup.
*/

async function main() {
    if (typeof Promise.try === "function") {
        let loading = true;
        const value = await Promise.try(() => 7).finally(() => {
            loading = false;
        });
        console.log(value, loading);
    } else {
        console.log("SKIP: Promise try is not supported by this runtime");
    }
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output (when supported):

7 false

Unsupported runtime output:
SKIP: Promise try is not supported by this runtime
*/
