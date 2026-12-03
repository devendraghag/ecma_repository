/*
Program: 02 - reject
Difficulty: Easy
Feature: Promise withResolvers
Edition: ES2024
Concept: reject
What you will learn:
Separate a promise from the functions that settle it. Focus: reject.
*/

async function main() {
    if (typeof Promise.withResolvers === "function") {
        const { promise, reject } = Promise.withResolvers();
        reject(new Error("bad"));
        try {
            await promise;
        } catch (e) {
            console.log(e.message);
        }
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

bad

Unsupported runtime output:
SKIP: Promise withResolvers is not supported by this runtime
*/
