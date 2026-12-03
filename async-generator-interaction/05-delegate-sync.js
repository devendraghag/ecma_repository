/*
Program: 05 - delegate sync
Difficulty: Medium
Feature: Async Generator Interaction
Edition: ES2018
Concept: delegate sync
What you will learn:
Await generator results, send values, delegate async sequences, and close streams. Focus: delegate sync.
*/

async function main() {
    async function* gen() {
        yield* [1, 2];
    }
    const out = [];
    for await (const n of gen()) out.push(n);
    console.log(out.join(","));
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

1,2
*/
