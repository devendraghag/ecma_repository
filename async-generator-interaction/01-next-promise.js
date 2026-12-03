/*
Program: 01 - next promise
Difficulty: Easy
Feature: Async Generator Interaction
Edition: ES2018
Concept: next promise
What you will learn:
Await generator results, send values, delegate async sequences, and close streams. Focus: next promise.
*/

async function main() {
    async function* gen() {
        yield 1;
    }
    const it = gen();
    const p = it.next();
    console.log(p instanceof Promise, (await p).value);
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

true 1
*/
