/*
Program: 06 - thenable
Difficulty: Medium
Feature: Promise withResolvers
Edition: ES2024
Concept: thenable
What you will learn:
Separate a promise from the functions that settle it. Focus: thenable.
*/

async function main() {
    if (typeof Promise.withResolvers === "function") {
        const { promise, resolve } = Promise.withResolvers();
        resolve({
            then(done) {
                done(5);
            }
        });
        console.log(await promise);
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

5

Unsupported runtime output:
SKIP: Promise withResolvers is not supported by this runtime
*/
