/*
Program: 06 - delegate async
Difficulty: Medium
Feature: Async Generator Interaction
Edition: ES2018
Concept: delegate async
What you will learn:
Await generator results, send values, delegate async sequences, and close streams. Focus: delegate async.
*/

async function main() {
    async function* inner() {
        yield 1;
    }
    async function* outer() {
        yield* inner();
        yield 2;
    }
    const out = [];
    for await (const n of outer()) out.push(n);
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
