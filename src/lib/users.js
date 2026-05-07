import bcrypt from "bcryptjs";

export const users = [
  {
    id: "1",
    email: "teacher@test.com",
    password: "$2b$10$IYltJGmm/GYQSKA/f0me0.CFYwIzDEs3EsCD00K6Cvo23orYh.pSC",
    role: "teacher",
    name: "Udayan",
  },
  {
    id: "2",
    email: "principal@test.com",
    password: "$2b$10$IYltJGmm/GYQSKA/f0me0.CFYwIzDEs3EsCD00K6Cvo23orYh.pSC",
    role: "principal",
    name: "Principal",
  },
];

export function findUserByEmail(email) {
  return users.find((u) => u.email === email);
}
