/*
Program: 04 - first settlement
Difficulty: Medium
Feature: Promise withResolvers
Edition: ES2024
Concept: first settlement
What you will learn:
Separate a promise from the functions that settle it. Focus: first settlement.
*/

async function main() {
    if (typeof Promise.withResolvers === "function") {
        const { promise, resolve } = Promise.withResolvers();
        resolve(1);
        resolve(2);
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

1

Unsupported runtime output:
SKIP: Promise withResolvers is not supported by this runtime
*/
