const jwt =require("jsonwebtoken");

const SECRET = "SECRET_KEY";

function generateToken(userId) {
  return jwt.sign({ userId }, SECRET, { expiresIn: "1d" });
}
 function verifyToken(token) {
  return jwt.verify(token, SECRET);
}

module.exports={generateToken,verifyToken}