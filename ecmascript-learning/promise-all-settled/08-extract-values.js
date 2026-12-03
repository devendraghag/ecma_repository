/*
Program: 08 — extract successful values
Difficulty: Hard
Feature: Promise.allSettled()
Concept: extract successful values
What you will learn:
How to use Promise.allSettled() for this use case.
*/

Promise.allSettled([
    Promise.resolve(1),
    Promise.reject("x"),
    Promise.resolve(3)
]).then((r) =>
    console.log(
        r
            .filter((x) => x.status === "fulfilled")
            .map((x) => x.value)
            .join(",")
    )
);

/*
Expected Output:

1,3
*/
