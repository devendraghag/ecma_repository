/*
Program: 10 - owner grouping
Difficulty: Real-world / Interview
Feature: Map groupBy
Edition: ES2024
Concept: owner grouping
What you will learn:
Group iterable values using keys of any type, preserving key identity. Focus: owner grouping.
*/

if (typeof Map.groupBy === "function") {
    const owner = { name: "Asha" };
    const groups = Map.groupBy(
        [
            { owner, id: 1 },
            { owner, id: 2 }
        ],
        (x) => x.owner
    );
    console.log(
        groups
            .get(owner)
            .map((x) => x.id)
            .join(",")
    );
} else {
    console.log("SKIP: Map groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

1,2

Unsupported runtime output:
SKIP: Map groupBy is not supported by this runtime
*/
