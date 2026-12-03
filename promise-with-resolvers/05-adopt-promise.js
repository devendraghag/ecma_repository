/*
Program: 05 - adopt promise
Difficulty: Medium
Feature: Promise withResolvers
Edition: ES2024
Concept: adopt promise
What you will learn:
Separate a promise from the functions that settle it. Focus: adopt promise.
*/

async function main() {
    if (typeof Promise.withResolvers === "function") {
        const { promise, resolve } = Promise.withResolvers();
        resolve(Promise.resolve(9));
        console.log(await promise);
    } else {
        console.log(
            "SKIP: Promise withResolvers is not supported by this runtime"
        );
    }
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output (when supported):

9

Unsupported runtime output:
SKIP: Promise withResolvers is not supported by this runtime
*/
