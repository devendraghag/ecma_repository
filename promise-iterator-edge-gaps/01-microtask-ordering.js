/*
Program: 01 - microtask ordering
Difficulty: Easy
Feature: Promise and Iterator Edge Cases
Edition: ES2015–ES2025
Concept: microtask ordering
What you will learn:
Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs. Focus: microtask ordering.
*/

async function main() {
    console.log("sync");
    Promise.resolve().then(() => console.log("promise"));
    queueMicrotask(() => console.log("microtask"));
    console.log("end");
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

sync
end
promise
microtask
*/
