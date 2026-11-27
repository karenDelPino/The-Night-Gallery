require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const supabase = require("./config/supabase");
const authRoutes = require("./routes/auth.routes");

const app = express();

const PORT = process.env.PORT || 3001;

// Configuración de seguridad
app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  }),
);

app.use(express.json({ limit: "100kb" }));
app.use("/api/auth", authRoutes);

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    message: "Bienvenido al backend de León Fest",
  });
});

// Verificar estado del servidor
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    application: "León Fest",
    message: "Backend funcionando correctamente",
  });
});

app.get("/api/test-supabase", async (req, res) => {
  try {
    const { error } = await supabase.from("guests").select("id").limit(1);

    if (error) {
      throw error;
    }

    res.json({
      status: "ok",
      message: "Supabase conectado correctamente",
    });
  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      status: "error",
      message: "Error al conectar con Supabase",
    });
  }
});

// Iniciar servidor
app.listen(PORT, "127.0.0.1", () => {
  console.log("Servidor León Fest iniciado");
  console.log(`http://localhost:${PORT}`);
});
