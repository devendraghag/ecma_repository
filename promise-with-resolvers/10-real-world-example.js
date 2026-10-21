/*
Program: 10 - one-time signal
Difficulty: Real-world / Interview
Feature: Promise withResolvers
Edition: ES2024
Concept: one-time signal
What you will learn:
Separate a promise from the functions that settle it. Focus: one-time signal.
*/

async function main() {
    if (typeof Promise.withResolvers === "function") {
        const signal = Promise.withResolvers();
        function complete() {
            signal.resolve("DONE");
        }
        complete();
        console.log(await signal.promise);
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

DONE

Unsupported runtime output:
SKIP: Promise withResolvers is not supported by this runtime
*/
