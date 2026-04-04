## What are you using for implementing WebSockets?

I used the ws library in Node.js to implement WebSockets.
Each client connects using a JWT token, which I verify during connection.
Once authenticated, I store the WebSocket connection in a Map (userId → socket) so I can push messages to specific users in real time.

This allows efficient one-to-one and group communication without polling.

## How would you support other message types like audio, documents, etc?

I designed the message schema to support multiple types using a type field (like text, image, audio, document).

Instead of storing files directly, I store a URL in the content field. In a real system, these files would be uploaded to object storage like azure Blob storage, and only the URL would be saved in the database.

This keeps the backend scalable and avoids storing large binary data in the database.

## How do we check if someone is typing?

I implemented typing indicators using lightweight WebSocket events.

When a user starts typing, the client sends a typing event, and when they stop, it sends a stop_typing event.

The server broadcasts these events to other users in the same chat.

Since typing is a temporary state, I don’t store it in the database. It’s handled entirely in real time through WebSockets.

In a scaled system, these events can be propagated using Redis Pub/Sub across multiple servers.

## How can we separate Admin, Read, or Write members in the group?

I implemented role-based access control using a chat_members table with a role field.

Before sending a message, I check the user’s role:

If the user is not part of the chat → reject
If the role is READ_ONLY → block sending messages

This ensures proper permission handling at the backend level.

This approach can be extended to support admin actions like adding/removing users.

## 🧠 High-Level Architecture

The system follows a **real-time, event-driven architecture** using WebSockets.

---

### 🔹 Core Components

#### 1. Client

- Connects to the server via WebSocket using JWT authentication
- Sends real-time events like:
  - `send_message`
  - `typing`
  - `stop_typing`

---

#### 2. WebSocket Server (Node.js + ws)

- Handles real-time bidirectional communication

- Authenticates users using JWT at connection time

- Maintains an in-memory connection map:

  `userId → WebSocket connection`

- Routes messages/events to the appropriate connected users

---

#### 3. PostgreSQL Database

Stores all persistent data:

- Users
- Chats
- Chat Members (with roles)
- Messages

---

## 🔁 Message Flow

When a user sends a message:

1. Client sends a `send_message` event via WebSocket
2. Server:
   - Authenticates user using JWT
   - Validates user role (RBAC)
   - Stores message in PostgreSQL

3. Server fetches all members of the chat
4. For each member:
   - Looks up active WebSocket connection using `clients Map`
   - Sends the message in real-time

---

## ⌨️ Typing Flow

Typing indicators are handled as **ephemeral (non-persistent) events**:

1. Client sends a `typing` event
2. Server broadcasts this event to other chat members
3. No database storage is involved
4. Client sends `stop_typing` when typing stops

---

## 📦 Media Handling (Audio, Documents, etc.)

Media messages follow a **reference-based approach**:

- Files are uploaded to external storage (e.g., AZURE Blob Storage)
- Only the file URL is stored in the database (`content` field)
- A `type` field is used to distinguish message types:
  - `text`
  - `image`
  - `audio`
  - `document`

---

## 🔐 Role-Based Access Control (RBAC)

Authorization is enforced at the backend using the `chat_members` table.

### Roles:

- `ADMIN`
- `MEMBER`
- `READ_ONLY`

### Rules:

- If user is not part of the chat → request is rejected
- If role is `READ_ONLY` → sending messages is blocked
- Only authorized users can perform actions

---

## ✅ Summary

This architecture enables:

- Real-time communication using WebSockets
- Secure access via JWT authentication
- Scalable design with optional Redis integration
- Clean separation of concerns between communication, storage, and authorization
