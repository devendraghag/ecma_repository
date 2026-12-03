/*
Program: 02 - global scope isolation
Difficulty: Easy
Feature: Dynamic Function Constructor Variants
Edition: ES1+
Concept: global scope isolation
What you will learn:
Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior. Focus: global scope isolation.
*/

async function main() {
    const local = 7;
    const fn = new Function("return typeof local");
    console.log(fn());
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

undefined
*/
