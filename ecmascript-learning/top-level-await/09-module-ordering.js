/*
Feature: Top-Level await
Concept: Wait for a dependency with top-level await before evaluating its consumer
What you will learn:
Wait for a dependency with top-level await before evaluating its consumer.
*/

import { configuration } from "./configuration.mjs";
console.log(configuration + "-ready");

/*
Expected Output:

config-ready
*/
