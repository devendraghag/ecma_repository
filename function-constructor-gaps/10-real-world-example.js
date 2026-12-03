/*
Program: 10 - generated predicate workflow
Difficulty: Real-world / Interview
Feature: Dynamic Function Constructor Variants
Edition: ES1+
Concept: generated predicate workflow
What you will learn:
Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior. Focus: generated predicate workflow.
*/

async function main() {
    const makeCheck = new Function(
        "value",
        "return value !== null && value !== undefined"
    );
    console.log(makeCheck(0), makeCheck(null));
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

true false
*/
