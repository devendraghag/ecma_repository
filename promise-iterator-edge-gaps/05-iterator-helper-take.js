/*
Program: 05 - iterator helper take
Difficulty: Medium
Feature: Promise and Iterator Edge Cases
Edition: ES2015–ES2025
Concept: iterator helper take
What you will learn:
Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs. Focus: iterator helper take.
*/

async function main() {
    console.log(
        typeof Iterator === "function"
            ? Iterator.from([1, 2, 3])
                  .map((n) => n * 2)
                  .take(2)
                  .toArray()
                  .join(",")
            : "SKIP: Iterator helpers unsupported"
    );
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

2,4
*/
