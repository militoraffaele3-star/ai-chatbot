import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());
import path from "path";

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Server AI attivo 🚀");
});

import { loadMemory, updateMemory } from "./memory.js";
import { askAI } from "./ai.js";

let memory = loadMemory();

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    console.log("Utente:", message);

    // 🔥 aggiorna memoria
    updateMemory(memory, message);

    // 🤖 chiama AI
    const reply = await askAI(message, memory);

    // 📤 risposta al browser
    res.json({
      reply: reply
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Errore server" });
  }
});

app.listen(PORT, () => {
  console.log(`Server avviato su http://localhost:${PORT}`);
});