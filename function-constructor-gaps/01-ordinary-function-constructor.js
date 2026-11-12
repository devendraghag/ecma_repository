/*
Program: 01 - ordinary Function constructor
Difficulty: Easy
Feature: Dynamic Function Constructor Variants
Edition: ES1+
Concept: ordinary Function constructor
What you will learn:
Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior. Focus: ordinary Function constructor.
*/

async function main() {
    const fn = new Function("a", "b", "return a + b");
    console.log(fn(2, 3));
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

5
*/
