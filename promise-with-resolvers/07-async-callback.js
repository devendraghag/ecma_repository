/*
Program: 07 - async callback
Difficulty: Hard
Feature: Promise withResolvers
Edition: ES2024
Concept: async callback
What you will learn:
Separate a promise from the functions that settle it. Focus: async callback.
*/

async function main() {
    if (typeof Promise.withResolvers === "function") {
        const { promise, resolve } = Promise.withResolvers();
        setTimeout(() => resolve("ready"), 1);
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

ready

Unsupported runtime output:
SKIP: Promise withResolvers is not supported by this runtime
*/
