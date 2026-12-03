/*
Program: 09 - constructor parameters
Difficulty: Hard
Feature: Dynamic Function Constructor Variants
Edition: ES1+
Concept: constructor parameters
What you will learn:
Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior. Focus: constructor parameters.
*/

async function main() {
    const fn = new Function("value", "return value * 2");
    console.log(fn(6));
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

12
*/
