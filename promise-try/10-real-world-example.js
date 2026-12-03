/*
Program: 10 - uniform validation
Difficulty: Real-world / Interview
Feature: Promise try
Edition: ES2025
Concept: uniform validation
What you will learn:
Lift synchronous return values, throws, promises, and thenables into a promise. Focus: uniform validation.
*/

async function main() {
    if (typeof Promise.try === "function") {
        function parse(input) {
            if (input === "bad") throw new Error("invalid");
            return Number(input);
        }
        console.log(await Promise.try(parse, "42"));
        try {
            await Promise.try(parse, "bad");
        } catch (e) {
            console.log(e.message);
        }
    } else {
        console.log("SKIP: Promise try is not supported by this runtime");
    }
}
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
/*
Expected Output (when supported):

42
invalid

Unsupported runtime output:
SKIP: Promise try is not supported by this runtime
*/
