/*
Program: 07 - thenable assimilation
Difficulty: Hard
Feature: Promise and Iterator Edge Cases
Edition: ES2015–ES2025
Concept: thenable assimilation
What you will learn:
Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs. Focus: thenable assimilation.
*/

async function main() {
    const thenable = {
        then(resolve) {
            resolve(7);
        }
    };
    Promise.resolve(thenable).then((value) => console.log(value));
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

7
*/
