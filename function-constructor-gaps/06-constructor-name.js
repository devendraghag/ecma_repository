/*
Program: 06 - constructor name
Difficulty: Medium
Feature: Dynamic Function Constructor Variants
Edition: ES1+
Concept: constructor name
What you will learn:
Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior. Focus: constructor name.
*/

async function main() {
    const Ctor = Object.getPrototypeOf(function* () {}).constructor;
    console.log(Ctor.name);
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

GeneratorFunction
*/
