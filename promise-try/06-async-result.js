/*
Program: 06 - async result
Difficulty: Medium
Feature: Promise try
Edition: ES2025
Concept: async result
What you will learn:
Lift synchronous return values, throws, promises, and thenables into a promise. Focus: async result.
*/

async function main() {
    if (typeof Promise.try === "function") {
        console.log(await Promise.try(async () => "ready"));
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

ready

Unsupported runtime output:
SKIP: Promise try is not supported by this runtime
*/
