/*
Program: 08 - chaining
Difficulty: Hard
Feature: Promise try
Edition: ES2025
Concept: chaining
What you will learn:
Lift synchronous return values, throws, promises, and thenables into a promise. Focus: chaining.
*/

async function main() {
    if (typeof Promise.try === "function") {
        console.log(await Promise.try(() => 3).then((n) => n * 2));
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

6

Unsupported runtime output:
SKIP: Promise try is not supported by this runtime
*/
