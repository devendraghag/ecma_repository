/*
Program: 02 - sync throw
Difficulty: Easy
Feature: Promise try
Edition: ES2025
Concept: sync throw
What you will learn:
Lift synchronous return values, throws, promises, and thenables into a promise. Focus: sync throw.
*/

async function main() {
    if (typeof Promise.try === "function") {
        try {
            await Promise.try(() => {
                throw new Error("bad");
            });
        } catch (e) {
            console.log(e.message);
        }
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

bad

Unsupported runtime output:
SKIP: Promise try is not supported by this runtime
*/
