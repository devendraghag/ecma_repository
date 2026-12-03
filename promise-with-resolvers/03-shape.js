/*
Program: 03 - shape
Difficulty: Easy
Feature: Promise withResolvers
Edition: ES2024
Concept: shape
What you will learn:
Separate a promise from the functions that settle it. Focus: shape.
*/

async function main() {
    if (typeof Promise.withResolvers === "function") {
        const x = Promise.withResolvers();
        console.log(
            x.promise instanceof Promise,
            typeof x.resolve,
            typeof x.reject
        );
        x.resolve();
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

true function function

Unsupported runtime output:
SKIP: Promise withResolvers is not supported by this runtime
*/
