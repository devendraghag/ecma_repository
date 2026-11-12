/*
Program: 03 - empty race remains pending
Difficulty: Easy
Feature: Promise and Iterator Edge Cases
Edition: ES2015–ES2025
Concept: empty race remains pending
What you will learn:
Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs. Focus: empty race remains pending.
*/

async function main() {
    let settled = false;
    Promise.race([]).then(
        () => (settled = true),
        () => (settled = true)
    );
    queueMicrotask(() => console.log(settled));
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

false
*/
