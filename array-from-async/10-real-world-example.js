/*
Program: 10 - paged records
Difficulty: Real-world / Interview
Feature: Array fromAsync
Edition: ES2026
Concept: paged records
What you will learn:
Collect async iterables, sync iterables, or array-like values into an awaited array. Focus: paged records.
*/

async function main() {
    if (typeof Array.fromAsync === "function") {
        async function* rows() {
            yield { id: 1 };
            yield { id: 2 };
        }
        const values = await Array.fromAsync(rows(), async (row) => row.id);
        console.log(values.join(","));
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

1,2

Unsupported runtime output:
SKIP: Array fromAsync is not supported by this runtime
*/
