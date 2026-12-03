/*
Program: 10 - paged stream
Difficulty: Real-world / Interview
Feature: Async Generator Interaction
Edition: ES2018
Concept: paged stream
What you will learn:
Await generator results, send values, delegate async sequences, and close streams. Focus: paged stream.
*/

async function main() {
    async function* page() {
        yield [1, 2];
        yield [3];
    }
    async function* records() {
        for await (const p of page()) yield* p;
    }
    const out = [];
    for await (const n of records()) out.push(n);
    console.log(out.join(","));
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

1,2,3
*/
