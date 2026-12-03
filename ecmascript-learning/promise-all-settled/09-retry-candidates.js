/*
Program: 09 — identify failures for retry
Difficulty: Hard
Feature: Promise.allSettled()
Concept: identify failures for retry
What you will learn:
How to use Promise.allSettled() for this use case.
*/

const jobs = [1, 2, 3].map((n) =>
    n === 2 ? Promise.reject(new Error(`job${n}`)) : Promise.resolve(n)
);
Promise.allSettled(jobs).then((r) =>
    console.log(
        r
            .map((x, i) => (x.status === "rejected" ? i + 1 : null))
            .filter(Boolean)
            .join(",")
    )
);

/*
Expected Output:

2
*/
