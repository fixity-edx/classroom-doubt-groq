/**
 * Groq AI service:
 * Generates suggested answer/hint for a doubt.
 */
export async function generateHint({ title, description, subject }){
  const apiKey = process.env.GROQ_API_KEY;
  if(!apiKey) throw new Error("GROQ_API_KEY missing in .env");

  const model = process.env.GROQ_MODEL || "llama-3.1-8b-instant";

  const prompt = `You are a teaching assistant.
Give a helpful hint (not full final answer) for the student's doubt.
- Provide 4-6 bullet points.
- Keep it easy and beginner-friendly.
- Mention 1-2 resources/steps to learn.

Subject: ${subject}
Doubt Title: ${title}
Doubt Description: ${description}
Return plain text only.`;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: "You give safe and concise student hints." },
        { role: "user", content: prompt }
      ],
      temperature: 0.6,
      max_tokens: 220
    })
  });

  const data = await response.json();
  if(!response.ok){
    const msg = data?.error?.message || "Groq API error";
    throw new Error(msg);
  }

  return data?.choices?.[0]?.message?.content?.trim() || "";
}
