/*
Program: 10 - literal search
Difficulty: Real-world / Interview
Feature: RegExp escape
Edition: ES2025
Concept: literal search
What you will learn:
Escape dynamic literal text before embedding it into a regex source. Focus: literal search.
*/

if (typeof RegExp.escape === "function") {
    const input = "report (final).pdf";
    const p = new RegExp("^" + RegExp.escape(input) + "$");
    console.log(p.test(input), p.test("report XfinalY.pdf"));
} else {
    console.log("SKIP: RegExp escape is not supported by this runtime");
}
/*
Expected Output (when supported):

true false

Unsupported runtime output:
SKIP: RegExp escape is not supported by this runtime
*/
