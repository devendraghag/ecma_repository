/*
Program: 04 - AsyncFunction constructor
Difficulty: Medium
Feature: Dynamic Function Constructor Variants
Edition: ES1+
Concept: AsyncFunction constructor
What you will learn:
Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior. Focus: AsyncFunction constructor.
*/

async function main() {
    const Ctor = Object.getPrototypeOf(async function () {}).constructor;
    new Ctor("return await Promise.resolve(8)")().then(console.log);
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

8
*/
