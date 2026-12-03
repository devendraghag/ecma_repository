/*
Program: 03 - GeneratorFunction constructor
Difficulty: Easy
Feature: Dynamic Function Constructor Variants
Edition: ES1+
Concept: GeneratorFunction constructor
What you will learn:
Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior. Focus: GeneratorFunction constructor.
*/

async function main() {
    const Ctor = Object.getPrototypeOf(function* () {}).constructor;
    const gen = new Ctor("yield 7")();
    console.log(gen.next().value, gen.next().done);
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

7 true
*/
