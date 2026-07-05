export async function askAI(message, memory) {

  const prompt = `
Sei un assistente personale.

REGOLE IMPORTANTI:
- Usa SOLO queste informazioni come vere
- Non inventare nomi o età
- Se non sai qualcosa, dillo

MEMORIA UTENTE:
Nome: ${memory.name || "NON CONOSCIUTO"}
Età: ${memory.age || "NON NOTA"}

Utente ha scritto: ${message}

Rispondi in modo semplice e corretto.
`;

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "llama3.2",
      prompt: prompt,
      stream: false
    })
  });

  const data = await response.json();

  return data.response;
}