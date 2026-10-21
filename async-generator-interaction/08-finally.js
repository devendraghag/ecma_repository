/*
Program: 08 - finally
Difficulty: Hard
Feature: Async Generator Interaction
Edition: ES2018
Concept: finally
What you will learn:
Await generator results, send values, delegate async sequences, and close streams. Focus: finally.
*/

async function main() {
    async function* gen() {
        try {
            yield 1;
        } finally {
            console.log("closed");
        }
    }
    const it = gen();
    await it.next();
    await it.return();
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

closed
*/
