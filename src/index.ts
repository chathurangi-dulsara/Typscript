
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

import { TArray } from "./our_types";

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


const testArr: TArray = [1, 2, 3];

const a = testArr.filter((v: string | number): boolean => {
    if (typeof v === "number") {
        return v >= 2;
    }
    return false;
});
console.log(a); // Output: [2, 3]

const b = testArr.map((v: string | number): number => {
    if (typeof v === "number") {
        return v;
        
    }
    return 0;
});
console.log(b); 