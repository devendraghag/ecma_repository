/*
Program: 05 - AsyncGeneratorFunction constructor
Difficulty: Medium
Feature: Dynamic Function Constructor Variants
Edition: ES1+
Concept: AsyncGeneratorFunction constructor
What you will learn:
Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior. Focus: AsyncGeneratorFunction constructor.
*/

async function main() {
    const Ctor = Object.getPrototypeOf(async function* () {}).constructor;
    const gen = new Ctor("yield await Promise.resolve(9)")();
    gen.next().then((result) => console.log(result.value, result.done));
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

9 false
*/
