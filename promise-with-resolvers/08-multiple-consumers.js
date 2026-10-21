/*
Program: 08 - multiple consumers
Difficulty: Hard
Feature: Promise withResolvers
Edition: ES2024
Concept: multiple consumers
What you will learn:
Separate a promise from the functions that settle it. Focus: multiple consumers.
*/

async function main() {
    if (typeof Promise.withResolvers === "function") {
        const { promise, resolve } = Promise.withResolvers();
        const a = promise.then((n) => n * 2),
            b = promise.then((n) => n + 1);
        resolve(3);
        console.log((await Promise.all([a, b])).join(","));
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

6,4

Unsupported runtime output:
SKIP: Promise withResolvers is not supported by this runtime
*/
