/*
Program: 04 - iterator return on break
Difficulty: Medium
Feature: Promise and Iterator Edge Cases
Edition: ES2015–ES2025
Concept: iterator return on break
What you will learn:
Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs. Focus: iterator return on break.
*/

async function main() {
    const source = {
        [Symbol.iterator]() {
            let n = 0;
            return {
                next() {
                    return { value: ++n, done: false };
                },
                return() {
                    console.log("closed");
                    return { done: true };
                }
            };
        }
    };
    for (const n of source) {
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
closed
*/
