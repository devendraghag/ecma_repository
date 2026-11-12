/*
Program: 10 - iterator helper runtime guard
Difficulty: Real-world / Interview
Feature: Promise and Iterator Edge Cases
Edition: ES2015–ES2025
Concept: iterator helper runtime guard
What you will learn:
Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs. Focus: iterator helper runtime guard.
*/

async function main() {
    console.log(
        typeof Iterator === "function"
            ? Iterator.from([1]).toArray()[0]
            : "SKIP: Iterator helpers unsupported"
    );
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

1
*/
