# IIIT-NR Club — AI Chat Integration

This workspace adds a lightweight AI chat widget to the `club.html` site and provides a small Node.js backend that proxies chat requests to OpenAI.

What was added
- `club.html` — updated: floating chat widget UI that posts to `/api/chat`.
- `server.js` — Express server to serve the static site and forward `/api/chat` to OpenAI.
- `package.json` — scripts and dependencies.
- `.gitignore` — common ignores.

Prerequisites
- Node.js (16+ recommended)
- An OpenAI API key (set in environment variable `OPENAI_API_KEY`)

Quick start (Windows PowerShell)

1. Install dependencies:

```powershell
cd "c:\CODE WITH FRAXI-e\New folder"
npm install
```

2. Create a `.env` file in the same folder with:

```
OPENAI_API_KEY=sk-...your-key...
```

3. Run the server:

```powershell
npm start
```

4. Open the site in your browser:

http://localhost:3000/club.html

Notes
- The frontend sends a POST to `/api/chat` with a body like `{ messages: [{ role: 'user', content: '...' }], model: 'gpt-3.5-turbo' }`.
- The backend expects `OPENAI_API_KEY` in environment and forwards requests to OpenAI. If the key is missing the server returns a 500 and the widget shows a helpful message.
- For production, secure your API key and add rate limiting / authentication as needed.

Security
- Do not commit your `.env` or API keys to source control.

Next steps (optional)
- Add UI improvements, message history, streaming responses.
- Add server-side request validation and rate-limiting.
