# Personal Study-Buddy

A browser-based study assistant for asking questions about a course PDF. The
app extracts text page by page with PDF.js and uses Gemini to answer from that
document, including source and page citations.

## Run locally

Requirements: Node.js, npm, and a Gemini API key.

From the repository root:

```bash
npm install
```

Create `.env.local` in the repository root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite, upload a PDF, and ask a question about its
contents. The app loads PDF.js from a CDN, so the browser needs internet access
for that script.

To check a production build:

```bash
npm run build
```

## API-key note

Vite injects the configured Gemini key into the browser application. Treat this
as a local demo setup: a key included in a client-side bundle is visible to
users. Restrict the key in Google AI Studio, and use a server-side API proxy
before deploying this app for public use.
