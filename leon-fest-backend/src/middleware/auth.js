const supabase = require("../config/supabase");

async function requireAuth(req, res, next) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Sesión no encontrada",
      });
    }

    const token = authorization.substring(7);

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      return res.status(401).json({
        message: "Sesión inválida o expirada",
      });
    }

    req.user = data.user;

    next();
  } catch (error) {
    console.error("Error de autenticación:", error.message);

    return res.status(500).json({
      message: "Error de autenticación",
    });
  }
}

module.exports = { requireAuth };
