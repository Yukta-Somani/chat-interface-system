-- USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
    id uuid PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CHATS TABLE
CREATE TABLE IF NOT EXISTS public.chats (
    id uuid PRIMARY KEY,
    type VARCHAR(20) CHECK (type IN ('direct', 'group')),
    name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CHAT MEMBERS TABLE
CREATE TABLE IF NOT EXISTS public.chat_members (
    id uuid PRIMARY KEY,
    chat_id uuid REFERENCES public.chats(id) ON DELETE CASCADE,
    user_id uuid REFERENCES public.users(id) ON DELETE CASCADE,
    role VARCHAR(20) CHECK (role IN ('ADMIN', 'MEMBER', 'READ_ONLY')),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (chat_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_chat_members_user_id
ON public.chat_members(user_id);

-- MESSAGES TABLE
CREATE TABLE IF NOT EXISTS public.messages (
    id uuid PRIMARY KEY,
    chat_id uuid REFERENCES public.chats(id) ON DELETE CASCADE,
    sender_id uuid REFERENCES public.users(id),
    content TEXT,
    type VARCHAR(20) CHECK (type IN ('text', 'image', 'audio', 'document')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_messages_chat_id
ON public.messages(chat_id);