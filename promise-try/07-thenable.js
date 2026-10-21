/*
Program: 07 - thenable
Difficulty: Hard
Feature: Promise try
Edition: ES2025
Concept: thenable
What you will learn:
Lift synchronous return values, throws, promises, and thenables into a promise. Focus: thenable.
*/

async function main() {
    if (typeof Promise.try === "function") {
        console.log(
            await Promise.try(() => ({
                then(resolve) {
                    resolve(5);
                }
            }))
        );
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
