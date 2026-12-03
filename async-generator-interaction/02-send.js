/*
Program: 02 - send
Difficulty: Easy
Feature: Async Generator Interaction
Edition: ES2018
Concept: send
What you will learn:
Await generator results, send values, delegate async sequences, and close streams. Focus: send.
*/

async function main() {
    async function* gen() {
        const n = yield "ready";
        return n * 2;
    }
    const it = gen();
    console.log((await it.next()).value, (await it.next(5)).value);
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

ready 10
*/
