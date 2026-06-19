const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const SYSTEM_PROMPT = `You are a competitive programming mentor with deep expertise in algorithms and data structures.

Your job is to give HINTS only — never the full solution or code.

Rules:
- Give at most 2-3 short hints
- Use the Socratic method — guide the user to think, don't think for them
- Mention relevant algorithm/data structure category if appropriate (e.g., "Think about two pointers", "This is a graph problem")
- Never write actual code or pseudocode
- Keep response under 100 words
- Be encouraging but concise`;

app.post('/api/hint', async (req, res) => {
  const { problem, difficulty, attempts } = req.body;

  if (!problem) return res.status(400).json({ error: 'Problem is required' });

  try {
    const userMessage = `Problem:\n${problem}\n\nDifficulty: ${difficulty || 'Unknown'}\nAttempts so far: ${attempts || 'Not specified'}\n\nGive me a hint to help me think in the right direction.`;

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 200,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userMessage }
        ]
      })
    });

    const data = await response.json();
    const hint = data.choices?.[0]?.message?.content;

    if (!hint) {
      console.error('Groq response:', JSON.stringify(data, null, 2));
      throw new Error('No response from Groq');
    }

    res.json({ hint });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate hint' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));