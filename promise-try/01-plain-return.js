/*
Program: 01 - plain return
Difficulty: Easy
Feature: Promise try
Edition: ES2025
Concept: plain return
What you will learn:
Lift synchronous return values, throws, promises, and thenables into a promise. Focus: plain return.
*/

async function main() {
    if (typeof Promise.try === "function") {
        console.log(await Promise.try(() => 7));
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

7

Unsupported runtime output:
SKIP: Promise try is not supported by this runtime
*/
