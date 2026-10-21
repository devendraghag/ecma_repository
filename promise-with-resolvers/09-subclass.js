/*
Program: 09 - subclass
Difficulty: Hard
Feature: Promise withResolvers
Edition: ES2024
Concept: subclass
What you will learn:
Separate a promise from the functions that settle it. Focus: subclass.
*/

async function main() {
    if (typeof Promise.withResolvers === "function") {
        class P extends Promise {}
        const x = P.withResolvers();
        console.log(x.promise instanceof P);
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

true

Unsupported runtime output:
SKIP: Promise withResolvers is not supported by this runtime
*/
