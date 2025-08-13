// pages/api/generate.js
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    let { prompt, type } = req.body;

    if (!prompt || prompt.trim() === "") {
      prompt = "Generate 3 creative social media post ideas with topic and text";
      type = "posts";
    }

    // Call Pollinations AI
    const response = await fetch(
      `https://text.pollinations.ai/${encodeURIComponent(prompt)}`,
      {
        method: "GET",
        headers: { "Content-Type": "text/plain" }
      }
    );

    if (!response.ok) {
      throw new Error(`Pollinations API error: ${response.statusText}`);
    }

    const text = await response.text();

    if (type === "posts") {
      // Parse into array of {topic, text}
      const posts = text
        .split("\n")
        .filter(line => line.trim() !== "")
        .map(line => {
          const match = line.match(/Topic\s*:\s*(.+?)\s*[-–]\s*Text\s*:\s*(.+)/i);
          if (match) {
            return { topic: match[1].trim(), text: match[2].trim() };
          }
          return { topic: "Idea", text: line.trim() };
        });

      return res.status(200).json({ posts });
    } else {
      // Return raw content string
      return res.status(200).json({ content: text.trim() });
    }

  } catch (error) {
    console.error("Error fetching from Pollinations.AI:", error);
    res.status(500).json({ error: "Error connecting to AI service." });
  }
}
