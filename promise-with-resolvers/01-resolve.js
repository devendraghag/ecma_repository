/*
Program: 01 - resolve
Difficulty: Easy
Feature: Promise withResolvers
Edition: ES2024
Concept: resolve
What you will learn:
Separate a promise from the functions that settle it. Focus: resolve.
*/

async function main() {
    if (typeof Promise.withResolvers === "function") {
        const { promise, resolve } = Promise.withResolvers();
        resolve(7);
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

7

Unsupported runtime output:
SKIP: Promise withResolvers is not supported by this runtime
*/
