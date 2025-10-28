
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

const testArr2 = [1, "a", 3, "b"];

const b = testArr2.map((v: string | number): number => (typeof v === 'number' && v > 2 ? v : 0));

console.log(b); // [1, 0, 3, 0]

const users = [
  { name: "Alice", age: 20 },
  { name: "Bob", age: 25 },
];

const names = users.map((user): string => {
     return user.name;
}) ;
console.log(names); 
