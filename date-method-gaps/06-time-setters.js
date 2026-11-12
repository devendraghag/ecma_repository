/*
Program: 06 - time setters
Difficulty: Medium
Feature: Date Method Coverage Gaps
Edition: ES1+
Concept: time setters
What you will learn:
Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples. Focus: time setters.
*/

const d = new Date(0);
d.setHours(1);
d.setMinutes(2);
d.setSeconds(3);
d.setMilliseconds(4);
console.log(d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds());
/*
Expected Output:

1 2 3 4
*/
