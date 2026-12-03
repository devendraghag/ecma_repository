/*
Program: 07 - await yielded promise
Difficulty: Hard
Feature: Async Generator Interaction
Edition: ES2018
Concept: await yielded promise
What you will learn:
Await generator results, send values, delegate async sequences, and close streams. Focus: await yielded promise.
*/

async function main() {
    async function* gen() {
        yield Promise.resolve(7);
    }
    console.log((await gen().next()).value);
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

7
*/
