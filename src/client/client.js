const { generateToken } = require("../utils/jwt");

// console.log(generateToken("user1"));
const jwt = require("jsonwebtoken");

console.log(jwt.sign({ userId: "11111111-1111-1111-1111-111111111111" }, "SECRET_KEY"));
console.log(jwt.sign({ userId: "22222222-2222-2222-2222-222222222222" }, "SECRET_KEY"));