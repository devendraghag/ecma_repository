/*
Program: 06 - async rejection handling
Difficulty: Medium
Feature: Promise and Iterator Edge Cases
Edition: ES2015–ES2025
Concept: async rejection handling
What you will learn:
Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs. Focus: async rejection handling.
*/

async function main() {
    async function run() {
        try {
            await Promise.reject(new Error("failed"));
        } catch (e) {
            console.log(e.message);
        }
    }
    run();
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

failed
*/
