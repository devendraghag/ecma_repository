/*
Program: 05 - synchronous invocation
Difficulty: Medium
Feature: Promise try
Edition: ES2025
Concept: synchronous invocation
What you will learn:
Lift synchronous return values, throws, promises, and thenables into a promise. Focus: synchronous invocation.
*/

async function main() {
    if (typeof Promise.try === "function") {
        const out = [];
        const p = Promise.try(() => out.push("call"));
        out.push("after");
        await p;
        console.log(out.join(","));
    } else {
        console.log("SKIP: Promise try is not supported by this runtime");
    }
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output (when supported):

call,after

Unsupported runtime output:
SKIP: Promise try is not supported by this runtime
*/
