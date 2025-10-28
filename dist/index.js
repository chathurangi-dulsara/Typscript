"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const users = [
    {
        userName: "alice123",
        age: 30,
        email: "alice@example.com",
        isActive: true
    },
    {
        userName: "ann456",
        age: 32,
        email: "ann@example.com",
        isActive: true
    }
];
function loginUser(users, user, email) {
    for (let i = 0; i < users.length; i++) {
        if (users[i].userName === user && users[i].email === email) {
            console.log(`Welcome back, ${users[i].userName}!`);
            return;
        }
    }
    console.log(`Login Failed.`);
}
loginUser(users, "alice123", "alice@example.com");
loginUser(users, "ann456", "ann@example.com");
