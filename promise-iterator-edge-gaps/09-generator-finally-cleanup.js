/*
Program: 09 - generator finally cleanup
Difficulty: Hard
Feature: Promise and Iterator Edge Cases
Edition: ES2015–ES2025
Concept: generator finally cleanup
What you will learn:
Make Promise job ordering, rejection behavior, and iterator cleanup visible in small deterministic programs. Focus: generator finally cleanup.
*/

async function main() {
    function* values() {
        try {
            yield 1;
            yield 2;
        } finally {
            console.log("cleanup");
        }
    }
    for (const value of values()) {
        console.log(value);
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
cleanup
*/
