const { WebSocketServer } =require("ws");
const { verifyToken } =require("../utils/jwt.js");
const { sendMessage, getChatMembers } = require("../services/messageService");


 const clients = new Map(); // userId → ws
 function setupWebSocket(server) {
  const wss = new WebSocketServer({ server });
 

  wss.on("connection", (ws, req) => {
    console.log("New client connected");
      try {
      // Extract token from URL
      const url = new URL(req.url, "http://localhost");
      const token = url.searchParams.get("token");

      if (!token) {
        ws.close();
        return;
      }

      // Verify token
      const decoded = verifyToken(token);
      const userId = decoded.userId;

      // Store connection
      clients.set(userId, ws);

      console.log(`✅ User connected: ${userId}`);
      // console.log(clients);


//    ws.on("message", async (message) => {
//   try {
//     const data = JSON.parse(message);
//     console.log(data);


//     if (data.event === "typing") {
//   const members = await getChatMembers(data.chatId);

//   members.forEach((memberId) => {
//     if (memberId !== userId && clients[memberId]) {
//       clients[memberId].send(JSON.stringify({
//         event: "typing",
//         userId,
//         chatId: data.chatId
//       }));
//     }
//   });
// }

// if (data.event === "stop_typing") {
//   const members = await getChatMembers(data.chatId);

//   members.forEach((memberId) => {
//     if (memberId !== userId && clients[memberId]) {
//       clients[memberId].send(JSON.stringify({
//         event: "stop_typing",
//         userId,
//         chatId: data.chatId
//       }));
//     }
//   });
// }

//     if (data.event === "send_message") {
//       const savedMessage = await sendMessage({
//         chatId: data.chatId,
//         senderId: userId, // from JWT
//         content: data.content,
//         type: data.type,
//       });

//       const members = await getChatMembers(data.chatId);
//       console.log(members);

//       members.forEach((memberId) => {
//         console.log(clients[memberId]);
//         if (clients[memberId]) {
//           console.log("isnide");
//           clients[memberId].send(JSON.stringify(savedMessage));
//         }
//       });
//     }

//   } catch (err) {
//     console.error("Error:", err.message);

//     ws.send(JSON.stringify({
//       error: err.message
//     }));
//   }
// });




      ws.on("message", async (message) => {
        try {
          const data = JSON.parse(message);
          console.log("📩 Received:", data);

          // =========================
          // 🔤 Typing Event
          // =========================
          if (data.event === "typing") {
            const members = await getChatMembers(data.chatId);

            members.forEach((memberId) => {
              if (memberId !== userId) {
                const socket = clients.get(memberId);

                if (socket) {
                  socket.send(JSON.stringify({
                    event: "typing",
                    userId,
                    chatId: data.chatId
                  }));
                }
              }
            });
          }

          // =========================
          // ⛔ Stop Typing
          // =========================
          if (data.event === "stop_typing") {
            const members = await getChatMembers(data.chatId);

            members.forEach((memberId) => {
              if (memberId !== userId) {
                const socket = clients.get(memberId);

                if (socket) {
                  socket.send(JSON.stringify({
                    event: "stop_typing",
                    userId,
                    chatId: data.chatId
                  }));
                }
              }
            });
          }

          // =========================
          // 💬 Send Message
          // =========================
          if (data.event === "send_message") {
            const savedMessage = await sendMessage({
              chatId: data.chatId,
              senderId: userId,
              content: data.content,
              type: data.type,
            });

            const members = await getChatMembers(data.chatId);

            console.log("👥 Members:", members);
            console.log("🧠 Connected Clients:", [...clients.keys()]);

            members.forEach((memberId) => {
              const socket = clients.get(memberId);

              console.log(`➡️ Sending to ${memberId}, Socket exists?`, !!socket);

              if (socket) {
                socket.send(JSON.stringify({
                  event: "new_message",
                  data: savedMessage
                }));
              }
            });
          }

        } catch (err) {
          console.error("❌ Error:", err.message);

          ws.send(JSON.stringify({
            error: err.message
          }));
        }
      });

    ws.on("close", () => {
       clients.delete(userId); 
      console.log("Client disconnected");
    });
  }catch(err){
    console.log("auth failed");
    ws.close();
  }
  });
}


module.exports={setupWebSocket, clients};