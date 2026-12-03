/*
Program: 08 - constructor strict mode
Difficulty: Hard
Feature: Dynamic Function Constructor Variants
Edition: ES1+
Concept: constructor strict mode
What you will learn:
Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior. Focus: constructor strict mode.
*/

async function main() {
    const fn = new Function("use strict; return this");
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
