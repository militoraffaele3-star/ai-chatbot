import readline from "node:readline";
import fs from "fs";
import { loadMemory, updateMemory } from "./memory.js";
import { askAI } from "./ai.js";
let memory = loadMemory();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const MEMORY_FILE = "./memory.json";





// 🔁 chat loop
function chat() {
  rl.question("Tu: ", async (input) => {
    if (input.toLowerCase() === "esci") {
      console.log("Chat chiusa 👋");
      rl.close();
      return;
    }

    console.log("AI sta pensando...\n");

    updateMemory(memory, input);
    const risposta = await askAI(input, memory);

    console.log("\nAI:", risposta, "\n");

    chat();
  });
}

chat();