/*
Program: 02 - promise self resolution
Difficulty: Easy
Feature: Promise and Iterator Edge Cases
Edition: ES2015–ES2025
Concept: promise self resolution
What you will learn:
Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs. Focus: promise self resolution.
*/

async function main() {
    let resolve;
    const p = new Promise((r) => {
        resolve = r;
    });
    resolve(p);
    p.catch((e) => console.log(e instanceof TypeError));
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

true
*/
