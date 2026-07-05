import fs from "fs";

const MEMORY_FILE = "./memory.json";

// 🔥 carica memoria
export function loadMemory() {
  if (!fs.existsSync(MEMORY_FILE)) {
    return { name: "", age: "", notes: [] };
  }
  return JSON.parse(fs.readFileSync(MEMORY_FILE, "utf-8"));
}

// 🔥 salva memoria
export function saveMemory(memory) {
  fs.writeFileSync(MEMORY_FILE, JSON.stringify(memory, null, 2));
}

// 🔥 aggiorna memoria
export function updateMemory(memory, input) {
  const text = input.toLowerCase();

  // 🔥 nome (più varianti)
  const nameMatch = input.match(/(mi chiamo|sono|il mio nome è|chiamami)\s+([a-zA-ZÀ-ÿ]+)/i);
  if (nameMatch) {
    memory.name = nameMatch[2];
  }

  // 🔥 età (più varianti)
  const ageMatch = text.match(/(ho|età|anni)\s+(\d+)\s*(anni)?/i);
  if (ageMatch) {
    memory.age = ageMatch[2];
  }

  saveMemory(memory);
  return memory;
}