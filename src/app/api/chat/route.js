const GROQ_CHAT_URL = "https://api.groq.com/openai/v1/chat/completions";

function getReply(data) {
  if (data.choices && data.choices.length > 0) {
    return data.choices[0].message?.content;
  }

  if (data.error) {
    return data.error.message;
  }

  return "⚠️ No response";
}

export async function POST(req) {
  try {
    const { message } = await req.json();

    const response = await fetch(GROQ_CHAT_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          {
            role: "system",
            content: "You are a helpful AI assistant.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const data = await response.json();
    const reply = getReply(data);

    return Response.json({ reply });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}