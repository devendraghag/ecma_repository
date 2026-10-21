/*
Program: 09 - break closes
Difficulty: Hard
Feature: Async Generator Interaction
Edition: ES2018
Concept: break closes
What you will learn:
Await generator results, send values, delegate async sequences, and close streams. Focus: break closes.
*/

async function main() {
    async function* gen() {
        try {
            yield 1;
            yield 2;
        } finally {
            console.log("cleanup");
        }
    }
    for await (const n of gen()) {
        console.log(n);
        break;
    }
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

1
cleanup
*/
