"use server";

import { createClient } from "@/lib/supabase/server";
import { cpfSchema } from "@/lib/validators/auth";

export async function updateProfile({ cpf }: { cpf: string }) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Não autenticado" };
  }

  const result = cpfSchema.safeParse(cpf);
  if (!result.success) {
    return { error: "CPF inválido" };
  }

  const { error } = await supabase
    .from("profiles")
    .update({ cpf: result.data })
    .eq("id", user.id);

  if (error) {
    return { error: "Erro ao atualizar perfil" };
  }

  return { success: true };
}
