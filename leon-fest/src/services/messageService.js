import { supabase } from "../lib/supabase";

// Obtener las dedicatorias
export async function getMessages() {
  const { data, error } = await supabase
    .from("messages")
    .select("id, author_name, message, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data || [];
}

// Guardar una nueva dedicatoria
export async function createMessage(authorName, message) {
  const name = authorName.trim();
  const content = message.trim();

  if (!name || !content) {
    throw new Error("Completá tu nombre y tu mensaje.");
  }

  if (name.length > 100 || content.length > 1000) {
    throw new Error("Superaste la cantidad de caracteres permitidos.");
  }

  const { data, error: userError } = await supabase.auth.getUser();

  if (userError || !data.user) {
    throw new Error("No encontramos tu sesión.");
  }

  const { data: newMessage, error } = await supabase
    .from("messages")
    .insert({
      guest_id: data.user.id,
      author_name: name,
      message: content,
    })
    .select("id, author_name, message, created_at")
    .single();

  if (error) {
    throw error;
  }

  return newMessage;
}
