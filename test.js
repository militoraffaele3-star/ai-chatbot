const response = await fetch("http://localhost:11434/api/generate", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "llama3.2",
    prompt: "Ciao, spiegami cos'è l'intelligenza artificiale in modo semplice",
    stream: false
  }),
});

const data = await response.json();
console.log(data.response);