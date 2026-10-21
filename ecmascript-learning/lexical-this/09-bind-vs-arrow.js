/*
Feature: Lexical this
Concept: Compare bound normal callbacks with arrows that capture this
What you will learn:
Compare bound normal callbacks with arrows that capture this.
*/

const obj = {
    value: 4,
    run() {
        function read() {
            return this.value;
        }
        const bound = [1].map(read.bind(this))[0];
        const arrow = [1].map(() => this.value)[0];
        return [bound, arrow];
    }
};
console.log(obj.run().join(","));

/*
Expected Output:

4,4
*/
