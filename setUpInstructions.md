## ⚙️ Environment Variables

Create a `.env` file in the root directory and add the following:

```env
DB_USER
DB_HOST
DB_NAME
DB_PASSWORD
DB_PORT
```

---

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone <https://github.com/Yukta-Somani/chat-interface-system.git>

```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Setup PostgreSQL Database

- Make sure PostgreSQL is installed and running
- Create a database named:

```sql
CREATE DATABASE chatInterface;
```

---

### 4. Configure Environment Variables

- Create a `.env` file (see above section)
- Update credentials if needed

---

### 5. Run Database Migrations / Tables

This project uses PostgreSQL with the following tables:

#### Tables Overview

- **users**
  - Stores user information (name, email)

- **chats**
  - Stores chat metadata (direct or group chats)

- **chat_members**
  - Maps users to chats
  - Stores roles: `ADMIN`, `MEMBER`, `READ_ONLY`

- **messages**
  - Stores all messages sent in chats
  - Supports multiple types:
    - `text`
    - `image`
    - `audio`
    - `document`

---

#### Create Tables Using Schema File

Run the following command:

```bash
psql -U postgres -d chatInterface -f schema.sql
```

---

### 6. Start the Server

```bash
npm run dev
```

---

## 🚀 Running the Application

- Server will start on:
  `http://localhost:3000`

- WebSocket endpoint will be available at:

  ```
  ws://localhost:3000
  ```

---

## ✅ Prerequisites

- Node.js (v16+ recommended)
- PostgreSQL
- npm or yarn

---
