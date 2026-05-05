# 🚀 Real-Time Chat Platform

A full-stack real-time messaging platform built with WebSockets, designed to simulate modern chat applications like Telegram or Discord.

⚡ Built with scalability, modular architecture, and real-time event handling in mind.

## ✨ Features

💬 Real-time messaging via WebSockets (Socket.IO)

🟢 User presence (online/offline + last seen)

⌨️ Typing indicators

❤️ Message reactions (emoji-based)

🖼️ Image sharing

🎤 Voice messages

👥 Group chats

📬 Read status (seen messages)

📡 Room-based event system (chat_*, user_*)

⚡ Optimized event broadcasting

## 🏗️ Architecture Overview


This project follows a modular, event-driven architecture:


Gateway layer – handles WebSocket connections and routing

Service layer – contains business logic (messages, reactions, presence, etc.)

Publisher layer – centralizes WebSocket event emission

Database layer – Prisma ORM with relational models

### Key Concepts

Chat Rooms → chat_${chatId}

User Channels → user_${userId}

Event-driven communication

Separation of concerns (Gateway ≠ Business Logic)

## 🧠 Real-Time Flow Examples
### 📩 Sending a message
1. Client emits send_message
2. Message is stored in DB
3. Server broadcasts to all chat members
4. Clients receive new_message
   
### ⌨️ Typing indicator
1. Client emits typing_start
2. Server notifies other chat members
3. Clients show “user is typing...”
   
### ❤️ Reactions
1. User reacts to message
2. Server toggles reaction in DB
3. Broadcast:
- new_reaction
- or remove_reaction
  
## 🛠️ Tech Stack
### Backend

- NestJS – WebSocket gateway & modular architecture
- Socket.IO – real-time communication
- Prisma – ORM
- PostgreSQL – database
  
### Frontend
- Next.js
- React
- TailwindCSS
  
## 📂 Project Structure
```bash
backend/
  src/
    chat/ # real-time messaging logic
      ├── chat.gateway.ts
      ├── chat.service.ts
      └── services/
    auth/  # JWT authentication
      ├── auth.module.ts
      ├── jwt.strategy.ts
      └── guards/
    prisma/ # database layer
      └── prisma.service.ts
    common/ # shared utilities
      └── utils/

frontend/
  src/
    components/
    hooks/
    context/
    pages/
```
🚀 Getting Started
### 1. Clone repository
```bash
git clone https://github.com/godscar1e/realtime-chat-platform.git
cd realtime-chat-platform
```
### 2. Install dependencies

Backend
```bash
cd backend
npm install
```
Frontend
```bash
cd frontend
npm install
```

### 3. Setup environment variables

Create .env in backend:
```bash
DATABASE_URL=
JWT_SECRET=
```

### 4. Run the app
Backend
```bash
npm run start:dev
```
Frontend
```bash
npm run dev
```

## 🔥 What Makes This Project Stand Out
- Not just a chat UI — real-time system design
- Clear separation between:
  
  - transport (WebSocket)
  
  - business logic (services)
  
  - event dispatching (publisher)
  
- Implements real-world features:
  - presence
  - typing
  - reactions
  - read receipts
- Designed with scalability in mind (room-based architecture)

## 📈 Possible Improvements
- Redis for scaling WebSocket connections
- Message pagination / infinite scroll
- Push notifications
- Rate limiting / anti-spam
- Docker support
- Horizontal scaling
