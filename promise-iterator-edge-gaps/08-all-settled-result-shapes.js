/*
Program: 08 - all settled result shapes
Difficulty: Hard
Feature: Promise and Iterator Edge Cases
Edition: ES2015–ES2025
Concept: all settled result shapes
What you will learn:
Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs. Focus: all settled result shapes.
*/

async function main() {
    Promise.allSettled([Promise.resolve(1), Promise.reject("x")]).then((r) =>
        console.log(r.map((x) => x.status).join(","))
    );
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

fulfilled,rejected
*/
