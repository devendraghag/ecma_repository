/*
Program: 10 - service extension
Difficulty: Real-world / Interview
Feature: Class Inheritance
Edition: ES2015
Concept: service extension
What you will learn:
Extend classes, call super, override methods, and subclass built-ins. Focus: service extension.
*/

class Service {
    format(id) {
        return "ORD-" + id;
    }
}
class AuditService extends Service {
    format(id) {
        return "AUDIT:" + super.format(id);
    }
}
console.log(new AuditService().format(42));
/*
Expected Output:

AUDIT:ORD-42
*/
