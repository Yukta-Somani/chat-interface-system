# Chat Interface System (Backend Focus)

## 📌 Overview

This is a backend-focused chat system built using Node.js and WebSockets.
It supports real-time messaging, role-based access control, and typing indicators.

---

## 🚀 Features

- Real-time messaging using WebSockets
- JWT-based authentication
- Role-based access control (Admin, Write, Read-only)
- Typing indicators (real-time)
- Support for multiple message types (text, audio, documents, etc.)
- PostgreSQL for persistent storage

---

## 🛠 Tech Stack

- Node.js
- WebSocket (`ws` library)
- PostgreSQL
- JWT Authentication

---

## ⚙️ System Design

### 🔹 WebSocket Handling

- WebSockets are implemented using the `ws` library.

- Each user connects with a JWT token.

- Active connections are stored in a Map:

  userId → WebSocket connection

- This allows sending messages directly to connected users.

---

### 🔹 Message Flow

1. Client sends a `send_message` event via WebSocket.
2. Server:
   - Validates user role
   - Saves message in PostgreSQL
   - Fetches all chat members
   - Broadcasts message to all connected users

---

### 🔹 Message Types

Messages support different types using a `type` field:

- `text`
- `image`
- `audio`
- `document`

The `content` field stores:

- Text (for normal messages)
- URL (for media files)

> In a production system, files would be stored in object storage (e.g.,azure blob storage), and only URLs would be saved.

---

### 🔹 Typing Indicator

Typing is handled using WebSocket events:

- `typing`
- `stop_typing`

Flow:

1. User starts typing → sends `typing` event
2. Server broadcasts to other users
3. User stops typing → sends `stop_typing`

> These events are not stored in the database since they are temporary.

---

### 🔹 Role-Based Access Control

Roles are managed using the `chat_members` table:

- `ADMIN`
- `WRITE`
- `READ_ONLY`

Before sending a message:

- If user is not part of chat → reject
- If role is `READ_ONLY` → block message sending

---

## 🧪 Testing

You can test using `wscat`:

### Connect:

wscat -c "ws://localhost:3000?token=YOUR_TOKEN"

### Send message:

{
"event": "send_message",
"chatId": "...",
"content": "Hello",
"type": "text"
}

### Typing:

{
"event": "typing",
"chatId": "..."
}

### Stop Typing:

{
"event": "stop_typing",
"chatId": "..."
}

---

## 📈 Scalability (Future Improvements)

- Use Redis Pub/Sub for distributed WebSocket servers
- Store media in cloud storage (Blob storage)
- Add message delivery/read receipts
- Add rate limiting

---

## ✅ Conclusion

This system demonstrates a scalable backend architecture for real-time chat applications using WebSockets, with proper authentication, authorization, and extensibility.
