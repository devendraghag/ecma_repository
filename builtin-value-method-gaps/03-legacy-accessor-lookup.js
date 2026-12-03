/*
Program: 03 - legacy accessor lookup
Difficulty: Easy
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: legacy accessor lookup
What you will learn:
Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins. Focus: legacy accessor lookup.
*/

const x = {
    get name() {
        return "Ada";
    },
    set age(value) {
        this.savedAge = value;
    }
};
console.log(
    typeof x.__lookupGetter__("name"),
    typeof x.__lookupSetter__("age")
);
/*
Expected Output:

function function
*/
