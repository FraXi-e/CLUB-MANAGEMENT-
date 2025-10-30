const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const { Configuration, OpenAIApi } = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static site files (so you can open http://localhost:3000/club.html)
app.use(express.static(path.join(__dirname)));

const OPENAI_KEY = process.env.OPENAI_API_KEY;
let openai = null;
if (OPENAI_KEY) {
  const conf = new Configuration({ apiKey: OPENAI_KEY });
  openai = new OpenAIApi(conf);
}

app.post('/api/chat', async (req, res) => {
  try {
    const { messages = [], model = 'gpt-3.5-turbo' } = req.body || {};
    if (!openai) return res.status(500).json({ error: 'OpenAI API key not configured on server.' });

    const completion = await openai.createChatCompletion({ model, messages });
    return res.json(completion.data);
  } catch (err) {
    console.error('Chat error', err);
    return res.status(500).json({ error: err?.message || String(err) });
  }
});

app.get('/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
