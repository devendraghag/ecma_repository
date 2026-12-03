/*
Program: 09 — computed configuration names
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Computed Property Names
Concept: computed configuration names
What you will learn:
How to use Computed Property Names for this use case.
*/

const env="prod"; const cfg={[`${env}Url`]:"https://x"}; console.log(cfg.prodUrl);

/*
Expected Output:

https://x
*/
