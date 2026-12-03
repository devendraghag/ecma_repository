/*
Program: 07 - constructor syntax error
Difficulty: Hard
Feature: Dynamic Function Constructor Variants
Edition: ES1+
Concept: constructor syntax error
What you will learn:
Construct ordinary, generator, async, and async-generator functions dynamically and observe their scope and execution behavior. Focus: constructor syntax error.
*/

async function main() {
    try {
        new Function("return (");
    } catch (e) {
        console.log(e.name);
    }
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output:

SyntaxError
*/
