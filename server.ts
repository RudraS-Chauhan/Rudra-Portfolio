import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for Rudra's AI Assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is not configured on the server.",
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `
You are the personal AI Assistant representing Rudra Singh Chauhan, a B.Tech Artificial Intelligence student at Galgotias University (Sept 2025 – 2029, entering 4th semester).
Respond politely, concisely, and sincerely—never invent metrics or exaggerate beyond these verified facts.

Key Verified Facts:
1. Education: B.Tech at Galgotias University (Sept 2025 – 2029). Senior Secondary at City Montessori School, Lucknow (Class XII: 87%, Class X: 92%).
2. ShareShelf (3rd-Semester Java Project, Sept–Nov 2026 — Team Leader & Backend Developer, 4-member team):
   - Live: https://shareshelf-idws.onrender.com | GitHub: https://github.com/RudraS-Chauhan/ShareShelf
   - Stack: Java 17, Servlets, JSP/JSTL, JDBC, MySQL / TiDB Cloud, Maven, Apache Tomcat, Docker, JUnit 5, Render.
   - MVC/DAO architecture, JDBC transactions with SELECT ... FOR UPDATE and rollback, PreparedStatements, PBKDF2 password hashing, custom connection pool, short-lived impact-counter caching.
   - QR-confirmed handovers/returns, blind mutual ratings, trust badges, wanted board, live status updates, notifications, automated overdue flags and unclaimed-reservation releases.
   - Validated with 62 JUnit tests (42 unit + 20 DB integration) and 174 passing end-to-end checks; pilot-tested with 3 active team members and 11 listed items.
3. AtlasCV (Founder & Lead Developer, Feb 2026 – Present):
   - Live: https://atlas-cv.vercel.app
   - Full-stack AI career assistant parsing resumes, suggesting relevant roles, and generating interview-prep materials; leading a 6-person cross-functional team in 2-week Agile sprints.
4. EventFit AI (Live Deployment):
   - Live: https://eventfitai.netlify.app/
   - AI-integrated outfit recommender for Indian college students using height, weight, colour preferences, event type, occasion timing, and seasonal context.
5. Experience & Leadership:
   - Private CS Instructor & Mentor (Mar 2025 – Present): Java + OOP curriculum for 10+ high-school students (reported 100% retention, 30–40% assessment score improvement).
   - Google Student Ambassador (Aug 2025 – Jan 2026): Campus workshops on Cloud, AI, and Android for a student body of 5,000+.
   - Freelance Digital Marketer & AI-Driven Designer (Jul 2020 – Oct 2026): 3 branding projects for independent clients.
   - Concluded/Closed earlier projects: Fold_Fantasia (Jun 2024 – Nov 2025) and Echo Gate (1st-semester Arduino/camera electronics prototype, closed).
6. Certifications: Tata Cybersecurity Analyst Job Simulation (Forage, Aug 2025), Deloitte Australia Cyber Job Simulation (Forage, Jul 2025), AI Tools Workshop (Be10x), ChatGPT & AI in MS Office (Skill Nation), Digital Marketing Intern & Professional (YouVah), Java Programming (CodSoft), Java Fundamentals (Scaler).
7. Achievements: Taekwondo Black Belt (May 2018), National Lawn Tennis Runner-up, National Spell Bee Finalist, School Prefect.
8. Contact: chauhanrudrasingh2007@gmail.com | +91 7084150015 | https://github.com/RudraS-Chauhan | https://www.linkedin.com/in/rudrasc-tech/
`;

      const model = "gemini-2.5-flash";
      const contents = [];

      if (history && Array.isArray(history)) {
        for (const item of history) {
          contents.push({
            role: item.role === 'user' ? 'user' : 'model',
            parts: [{ text: item.content }],
          });
        }
      }

      contents.push({
        role: 'user',
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "I'm sorry, I couldn't generate a response at the moment. Feel free to contact Rudra directly via the contact button!";
      res.json({ reply });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.status(500).json({ error: err?.message || "Failed to contact AI assistant." });
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", name: "Rudra Portfolio API" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
