/*
Program: 07 - epoch setter and valueOf
Difficulty: Hard
Feature: Date Method Coverage Gaps
Edition: ES1+
Concept: epoch setter and valueOf
What you will learn:
Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples. Focus: epoch setter and valueOf.
*/

const d = new Date(0);
d.setTime(1234);
console.log(d.valueOf(), d.getTime());
/*
Expected Output:

1234 1234
*/
