/*
Program: 04 - arguments
Difficulty: Medium
Feature: Promise try
Edition: ES2025
Concept: arguments
What you will learn:
Lift synchronous return values, throws, promises, and thenables into a promise. Focus: arguments.
*/

async function main() {
    if (typeof Promise.try === "function") {
        console.log(await Promise.try((a, b) => a + b, 2, 3));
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

5

Unsupported runtime output:
SKIP: Promise try is not supported by this runtime
*/
