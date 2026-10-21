/*
Program: 05 - descriptors
Difficulty: Medium
Feature: Object Inspection
Edition: ES3–ES2017
Concept: descriptors
What you will learn:
Inspect names, descriptors, ownership, enumerability, and prototypes. Focus: descriptors.
*/

const d = Object.getOwnPropertyDescriptors({
    a: 1,
    get b() {
        return 2;
    }
});
console.log(d.a.value, typeof d.b.get);
/*
Expected Output:

1 function
*/
