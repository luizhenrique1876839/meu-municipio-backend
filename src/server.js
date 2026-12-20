const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const dataDir = path.join(__dirname, "..", "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, "municipios.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS localizacoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    municipio TEXT NOT NULL,
    estado TEXT,
    codigo_ibge TEXT,
    endereco TEXT,
    criado_em TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
  )
`);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", mensagem: "API Meu Município funcionando" });
});

app.post("/localizacoes", (req, res) => {
  const { latitude, longitude, municipio, estado = "PE", codigo_ibge = null, endereco = null } = req.body || {};
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || !municipio || typeof municipio !== "string") {
    return res.status(400).json({ erro: "Informe latitude, longitude e municipio válidos." });
  }

  try {
    const result = db.prepare(`
      INSERT INTO localizacoes (latitude, longitude, municipio, estado, codigo_ibge, endereco)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(latitude, longitude, municipio.trim(), estado, codigo_ibge, endereco);

    const registro = db.prepare("SELECT * FROM localizacoes WHERE id = ?").get(result.lastInsertRowid);
    return res.status(201).json(registro);
  } catch (error) {
    console.error("Erro ao salvar localização:", error);
    return res.status(500).json({ erro: "Não foi possível salvar a localização." });
  }
});

app.get("/localizacoes", (_req, res) => {
  try {
    const registros = db.prepare("SELECT * FROM localizacoes ORDER BY id DESC").all();
    res.json(registros);
  } catch (error) {
    console.error("Erro ao listar localizações:", error);
    res.status(500).json({ erro: "Não foi possível consultar as localizações." });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Meu Município API disponível na porta ${PORT}`);
});
