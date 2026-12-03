/*
Program: 10 — process paginated batches
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: for await...of
Concept: process paginated batches
What you will learn:
How to use for await...of for this use case.
*/

async function* fetchPages(){yield [{id:1},{id:2}]; await Promise.resolve(); yield [{id:3}];} (async()=>{const ids=[]; for await(const page of fetchPages()) ids.push(...page.map(x=>x.id)); console.log(ids.join(","));})();

/*
Expected Output:

1,2,3
*/
