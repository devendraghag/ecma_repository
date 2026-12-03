/*
Program: 04 - throw caught
Difficulty: Medium
Feature: Async Generator Interaction
Edition: ES2018
Concept: throw caught
What you will learn:
Await generator results, send values, delegate async sequences, and close streams. Focus: throw caught.
*/

async function main() {
    async function* gen() {
        try {
            yield 1;
        } catch (e) {
            yield e.message;
        }
    }
    const it = gen();
    await it.next();
    console.log((await it.throw(new Error("bad"))).value);
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

bad
*/
