const {pool} =require( "../config/db.js");
const { v4: uuidv4 } = require("uuid");


async function getUserRole(chatId, userId) {
  const result = await pool.query(
    `SELECT role FROM chat_members 
     WHERE chat_id = $1 AND user_id = $2`,
    [chatId, userId]
  );

  if (result.rows.length === 0) {
    return null; // user not part of chat
  }

  return result.rows[0].role;
}

async function sendMessage({ chatId, senderId, content, type }) {
  // 🔐 Step 1: Check role
  const role = await getUserRole(chatId, senderId);

  if (!role) {
    throw new Error("User not part of this chat");
  }

  if (role === "READ_ONLY") {
    throw new Error("Permission denied: READ_ONLY user cannot send messages");
  }

  // ✅ Step 2: Save message
  const messageId = uuidv4();

  await pool.query(
    `INSERT INTO messages (id, chat_id, sender_id, content, type)
     VALUES ($1, $2, $3, $4, $5)`,
    [messageId, chatId, senderId, content, type]
  );

  return {
    id: messageId,
    chatId,
    senderId,
    content,
    type,
  };
}


 async function getChatMembers(chatId) {
  const result = await pool.query(
    `SELECT user_id FROM chat_members WHERE chat_id = $1`,
    [chatId]
  );


  return result.rows.map((row) => row.user_id);
}




module.exports={getChatMembers,sendMessage};