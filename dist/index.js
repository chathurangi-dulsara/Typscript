"use strict";
// const users: TUSER[] = [
//     {
//         userName: "alice123",
//         age: 30,
//         email: "alice@example.com",
//         isActive: true
//     },
//     {
//         userName: "ann456",
//         age: 32,
//         email: "ann@example.com",
//         isActive: true
//     }
// ];
Object.defineProperty(exports, "__esModule", { value: true });
// function loginUser(users: TUSER[], user: string, email: string): void {
//     for (let i: number = 0; i < users.length; i++) {
//         if (users[i].userName === user && users[i].email === email) {
//             console.log(`Welcome back, ${users[i].userName}!`);
//             return;
//         }
//     }
//     console.log(`Login Failed.`);
// }
// loginUser(users, "alice123", "alice@example.com");
// loginUser(users, "ann456", "ann@example.com");
const testArr = [1, 2, 3];
const a = testArr.filter((v) => {
    if (typeof v === "number") {
        return v >= 2;
    }
    return false;
});
console.log(a); // Output: [2, 3]
const b = testArr.map((v) => {
    if (typeof v === "number") {
        return v >= 2;
    }
    return false;
});
console.log(b);
