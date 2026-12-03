/*
Program: 03 - return
Difficulty: Easy
Feature: Async Generator Interaction
Edition: ES2018
Concept: return
What you will learn:
Await generator results, send values, delegate async sequences, and close streams. Focus: return.
*/

async function main() {
    async function* gen() {
        yield 1;
        yield 2;
    }
    const it = gen();
    await it.next();
    console.log(JSON.stringify(await it.return(9)));
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

{"value":9,"done":true}
*/
