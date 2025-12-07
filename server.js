import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer } from "http";
import { Server } from "socket.io";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

let players = [];

app.post("/join", (req, res) => {
  const { username } = req.body;
  if (!players.includes(username)) {
    players.push(username);
    io.emit("updatePlayers", players);
  }
  res.json({ players });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

const port = process.env.PORT || 3000;
httpServer.listen(port, () => {
  console.log("Server running on port " + port);
});
