/*
Program: 09 - source error
Difficulty: Hard
Feature: Array fromAsync
Edition: ES2026
Concept: source error
What you will learn:
Collect async iterables, sync iterables, or array-like values into an awaited array. Focus: source error.
*/

async function main() {
    if (typeof Array.fromAsync === "function") {
        async function* gen() {
            yield 1;
            throw new Error("bad");
        }
        try {
            await Array.fromAsync(gen());
        } catch (e) {
            console.log(e.message);
        }
    } else {
        console.log("SKIP: Array fromAsync is not supported by this runtime");
    }
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output (when supported):

bad

Unsupported runtime output:
SKIP: Array fromAsync is not supported by this runtime
*/
