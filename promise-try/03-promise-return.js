/*
Program: 03 - promise return
Difficulty: Easy
Feature: Promise try
Edition: ES2025
Concept: promise return
What you will learn:
Lift synchronous return values, throws, promises, and thenables into a promise. Focus: promise return.
*/

async function main() {
    if (typeof Promise.try === "function") {
        console.log(await Promise.try(() => Promise.resolve(9)));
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

9

Unsupported runtime output:
SKIP: Promise try is not supported by this runtime
*/
