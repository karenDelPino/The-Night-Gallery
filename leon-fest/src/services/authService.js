import { supabase } from "../lib/supabase";

const API_URL = import.meta.env.VITE_API_URL;

// Obtener o crear una sesión anónima
export async function getOrCreateSession() {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  if (data.session) {
    return data.session;
  }

  const { data: anonymousData, error: anonymousError } =
    await supabase.auth.signInAnonymously();

  if (anonymousError) {
    throw anonymousError;
  }

  return anonymousData.session;
}

// Validar el código de acceso
export async function validateAccessCode(code) {
  const session = await getOrCreateSession();

  const response = await fetch(`${API_URL}/auth/access`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.access_token}`,
    },
    body: JSON.stringify({ code }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "No se pudo ingresar");
  }

  return data;
}

// Comprobar si el invitado tiene acceso
export async function checkGuestAccess() {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  if (!data.session) {
    return false;
  }

  const { data: guest, error: guestError } = await supabase
    .from("guests")
    .select("access_granted")
    .eq("id", data.session.user.id)
    .maybeSingle();

  if (guestError) {
    throw guestError;
  }

  return guest?.access_granted === true;
}
