import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function main() {
  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: "Ciao, spiegami in modo semplice cos'è l'intelligenza artificiale"
  });

  console.log(response.output_text);
}

main();