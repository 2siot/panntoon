import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cutsPath = path.join(__dirname, "data", "cuts.json");
const storyPath = path.join(__dirname, "data", "story.json");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/cuts", async (req, res) => {
  const raw = await fs.readFile(cutsPath, "utf-8");
  res.type("json").send(raw);
});

app.put("/api/cuts", async (req, res) => {
  await fs.writeFile(cutsPath, JSON.stringify(req.body, null, 2), "utf-8");
  res.json({ ok: true });
});

app.get("/api/story", async (req, res) => {
  const raw = await fs.readFile(storyPath, "utf-8");
  res.type("json").send(raw);
});

app.put("/api/story", async (req, res) => {
  await fs.writeFile(storyPath, JSON.stringify(req.body, null, 2), "utf-8");
  res.json({ ok: true });
});

const PORT = process.env.PORT || 4173;
app.listen(PORT, () => {
  console.log(`KAIJA_TOON local server running:`);
  console.log(`  관리자 콘솔  → http://localhost:${PORT}/admin.html`);
  console.log(`  모바일 뷰어  → http://localhost:${PORT}/viewer.html`);
});
