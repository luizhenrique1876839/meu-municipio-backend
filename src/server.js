const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const dataDir = path.join(__dirname, "..", "data");
const dataFile = path.join(dataDir, "localizacoes.json");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, "[]", "utf8");
}

function lerRegistros() {
  try {
    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
  } catch (error) {
    console.error("Erro ao ler os registros:", error);
    return [];
  }
}

function salvarRegistros(registros) {
  fs.writeFileSync(dataFile, JSON.stringify(registros, null, 2), "utf8");
}

app.get("/health", (_req, res) => {
  res.json({ status: "ok", mensagem: "API Meu Município funcionando" });
});

app.post("/localizacoes", (req, res) => {
  const {
    latitude,
    longitude,
    municipio,
    estado = "PE",
    codigo_ibge = null,
    endereco = null
  } = req.body || {};

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    !municipio ||
    typeof municipio !== "string"
  ) {
    return res.status(400).json({
      erro: "Informe latitude, longitude e municipio válidos."
    });
  }

  try {
    const registros = lerRegistros();
    const registro = {
      id: registros.length
        ? Math.max(...registros.map((item) => Number(item.id) || 0)) + 1
        : 1,
      latitude,
      longitude,
      municipio: municipio.trim(),
      estado,
      codigo_ibge,
      endereco,
      criado_em: new Date().toISOString()
    };

    registros.push(registro);
    salvarRegistros(registros);

    return res.status(201).json(registro);
  } catch (error) {
    console.error("Erro ao salvar localização:", error);
    return res.status(500).json({
      erro: "Não foi possível salvar a localização."
    });
  }
});

app.get("/localizacoes", (_req, res) => {
  try {
    const registros = lerRegistros().sort(
      (a, b) => new Date(b.criado_em) - new Date(a.criado_em)
    );
    return res.json(registros);
  } catch (error) {
    console.error("Erro ao listar localizações:", error);
    return res.status(500).json({
      erro: "Não foi possível consultar as localizações."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Meu Município API disponível na porta ${PORT}`);
});
