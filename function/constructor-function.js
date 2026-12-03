/*
Program: 11 - Constructor Function
Purpose: Create objects with shared behavior using new.
Concept: new creates an object, connects it to User.prototype, and calls
User with this set to that object. Capitalized names are a convention.
*/

function User(name, role) {
    this.name = name;
    this.role = role;
}

User.prototype.describe = function () {
    return `${this.name}:${this.role}`;
};

const admin = new User("Asha", "ADMIN");
const member = new User("Ravi", "MEMBER");

console.log(admin.describe());
console.log(member.describe());
console.log(`User instance: ${admin instanceof User}`);
console.log(`Shared method: ${admin.describe === member.describe}`);

/*
Expected Output:
Asha:ADMIN
Ravi:MEMBER
User instance: true
Shared method: true
*/
