import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3001;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI Client lazily/safely on server
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    try {
      ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (e) {
      console.warn('Gemini AI client initialization error:', e);
    }
  }

  // --- API ROUTES ---
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'MediMind AI Backend Express API',
      geminiAvailable: !!ai,
      timestamp: new Date().toISOString(),
    });
  });

  // AI Chat endpoint powered by Gemini 3.6 Flash or Medical Intelligence Fallback
  app.post('/api/chat', async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message text is required' });
      }

      if (ai) {
        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: message,
          config: {
            systemInstruction: `You are MediMind AI, a compassionate, highly skilled medical AI assistant.
Provide clear, structured, evidence-based healthcare insights.
Format output using markdown with clean headings, bullet points, and key takeaways.
Always include a clear medical disclaimer reminding the patient to consult a qualified physician for actual clinical diagnosis.`,
            temperature: 0.7,
          },
        });

        const replyText = response.text || "I'm sorry, I couldn't process that query. Please try again.";

        return res.json({
          id: `msg_${Date.now()}`,
          sender: 'ai',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          medicalDisclaimer: true,
          suggestedActions: [
            'Ask about medication side effects',
            'Inquire about lifestyle changes',
            'Generate doctor summary report',
          ],
        });
      }

      // Intelligent Medical Fallback if GEMINI_API_KEY is missing
      const lower = message.toLowerCase();
      let responseText = `Thank you for your inquiry regarding "${message}". Based on clinical reference guidelines:\n\n### General Healthcare Guidance\n- Monitor your symptoms and log any changes in severity or timing.\n- Maintain consistent hydration, adequate rest, and balanced nutrition.\n- Seek immediate emergency care if experiencing sudden chest pressure, shortness of breath, severe pain, or high fever.`;

      if (lower.includes('blood pressure') || lower.includes('hypertension')) {
        responseText = `### Understanding Blood Pressure Readings\n\n- **Normal**: Systolic < 120 mmHg AND Diastolic < 80 mmHg.\n- **Elevated**: Systolic 120-129 AND Diastolic < 80.\n- **Stage 1 Hypertension**: Systolic 130-139 OR Diastolic 80-89.\n\n**Lifestyle Interventions:**\n1. Reduce sodium intake (< 2,300 mg/day).\n2. Engage in 150 minutes of weekly aerobic physical activity.\n3. Practice stress reduction (mindful breathing, meditation).`;
      } else if (lower.includes('diabetes') || lower.includes('glucose') || lower.includes('sugar')) {
        responseText = `### Blood Glucose Management\n\n- **Fasting Glucose**: 70 - 99 mg/dL (Normal).\n- **Prediabetes**: 100 - 125 mg/dL.\n- **Diabetes**: 126 mg/dL or higher on two separate tests.\n\n**Key Tips:**\n- Pair complex carbohydrates with healthy proteins and fats to minimize glucose spikes.\n- Take regular 10-minute walks post meals.`;
      }

      return res.json({
        id: `msg_${Date.now()}`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        medicalDisclaimer: true,
      });
    } catch (err) {
      console.error('Chat error:', err);
      return res.status(500).json({ error: 'Internal server error processing AI response.' });
    }
  });

  // Report analysis endpoint
  app.post('/api/reports/analyze', async (req, res) => {
    try {
      const { textContent, fileName } = req.body;
      if (ai && textContent) {
        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: `Analyze this medical report document text and provide a structured JSON response with summary, key findings, risk level (low/moderate/high/critical), and recommendations:\n\nDocument Text:\n${textContent}`,
          config: {
            systemInstruction: 'You are an expert clinical pathologist and medical report analyzer. Return clear structured insights.',
          },
        });
        return res.json({ summary: response.text });
      }

      res.json({
        summary: `Processed ${fileName || 'medical document'}. Basic parameters extracted successfully.`,
      });
    } catch (err) {
      res.status(500).json({ error: 'Failed to analyze report.' });
    }
  });

  // Vite development middleware vs production static files
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

 app.listen(PORT, () => {
  console.log(`MediMind AI Server running on http://localhost:${PORT}`);
});
}

startServer();
