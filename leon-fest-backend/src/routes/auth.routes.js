const express = require("express");
const { rateLimit } = require("express-rate-limit");
const { createHash, timingSafeEqual } = require("node:crypto");

const supabase = require("../config/supabase");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

const accessCode = process.env.EVENT_ACCESS_CODE;

if (!accessCode || accessCode.length < 2) {
  throw new Error("Configurá un código de acceso de al menos 2 caracteres");
}

// Limitar intentos de ingreso
const accessLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Demasiados intentos. Intentá más tarde.",
  },
});

// Comparar códigos de forma segura
function hashCode(code) {
  return createHash("sha256").update(code).digest();
}

// Validar código privado
router.post("/access", accessLimiter, requireAuth, async (req, res) => {
  try {
    const { code } = req.body || {};

    if (typeof code !== "string" || code.length > 128) {
      return res.status(400).json({
        message: "Ingresá un código válido",
      });
    }

    const validCode = timingSafeEqual(hashCode(code), hashCode(accessCode));

    if (!validCode) {
      return res.status(403).json({
        message: "Código de acceso incorrecto",
      });
    }

    const { error } = await supabase.from("guests").upsert(
      {
        id: req.user.id,
        access_granted: true,
      },
      {
        onConflict: "id",
        ignoreDuplicates: true,
      },
    );

    if (error) {
      throw error;
    }

    const { data: guest, error: guestError } = await supabase
      .from("guests")
      .select("access_granted")
      .eq("id", req.user.id)
      .single();

    if (guestError) {
      throw guestError;
    }

    if (!guest.access_granted) {
      return res.status(403).json({
        message: "Acceso no autorizado",
      });
    }

    return res.json({
      status: "ok",
      access_granted: true,
      message: "Bienvenido a León Fest",
    });
  } catch (error) {
    console.error("Error de acceso:", error.message);

    return res.status(500).json({
      message: "No se pudo validar el acceso",
    });
  }
});

module.exports = router;
