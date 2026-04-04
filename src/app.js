const express=require('express');
const http=require('http');
const dotenv=require('dotenv');
const { setupWebSocket } =require( "./sockets/socket.js");
const {pool}=require('./config/db.js');
dotenv.config();

const app = express();
app.use(express.json());

const server = http.createServer(app);

// Attach WebSocket
setupWebSocket(server);

// Basic route
app.get("/", (req, res) => {
  res.send("Chat interface server is Running");
});

app.get("/test-db", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.json(result.rows);
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});