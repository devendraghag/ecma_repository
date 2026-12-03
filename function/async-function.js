/*
Program: 09 - Async Function
Purpose: Work with Promise-based asynchronous results using await.
Concept: Async functions always return a Promise. A thrown error rejects
that Promise. The data loader below simulates a service without networking.
*/

async function loadUser(id) {
    if (id <= 0) throw new Error("User ID must be positive");
    return { id, name: "Asha" };
}

async function main() {
    const pendingUser = loadUser(1);
    console.log(`Returns Promise: ${pendingUser instanceof Promise}`);
    const user = await pendingUser;
    console.log(`User: ${user.id}:${user.name}`);

    try {
        await loadUser(0);
    } catch (error) {
        console.log(`Error: ${error.message}`);
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});

/*
Expected Output:
Returns Promise: true
User: 1:Asha
Error: User ID must be positive
*/
