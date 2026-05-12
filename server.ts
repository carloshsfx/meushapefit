import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // API Route for Coach AI
  app.post("/api/coach", async (req, res) => {
    try {
      const { message, systemInstruction, history } = req.body;
      
      if (!ai) {
        // Fallback mock response requested by user
        return res.json({ 
          text: "Olá! No momento estamos em modo de demonstração. Em breve terei plena capacidade de te orientar com IA! Por enquanto, continue focado nos seus treinos e dieta." 
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-exp",
        contents: [
          { role: 'user', parts: [{ text: systemInstruction }] },
          ...(history || []).map((h: any) => ({
            role: h.role === 'model' ? 'model' : 'user',
            parts: [{ text: h.parts?.[0]?.text || '' }]
          })),
          { role: 'user', parts: [{ text: message }] }
        ]
      });
      
      res.json({ text: response.text || "Não consegui gerar uma resposta." });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Erro no servidor de IA" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
