"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { erroDeValidacao, mensagemDoErro, type EstadoFormulario } from "@/lib/forms";
import {
  aniversarioSchema,
  edicaoAniversarioSchema,
  situacaoAniversarioSchema,
} from "@/lib/schemas/aniversarios";
import { dadosDoFormulario } from "@/lib/schemas/cadastros";
import { atualizarAniversario, criarAniversario, mudarSituacaoAniversario } from "@/lib/services/aniversarios";

function revalidar() {
  revalidatePath("/aniversarios");
  revalidatePath("/dashboard");
  revalidatePath("/agenda");
}

export async function criarAniversarioAction(
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const analise = aniversarioSchema.safeParse(dadosDoFormulario(formData));
  if (!analise.success) return erroDeValidacao(analise.error.issues);

  try {
    await criarAniversario(analise.data);
  } catch (erro) {
    return { erro: mensagemDoErro(erro) };
  }

  revalidar();
  redirect("/aniversarios");
}

export async function atualizarAniversarioAction(
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const analise = edicaoAniversarioSchema.safeParse(dadosDoFormulario(formData));
  if (!analise.success) return erroDeValidacao(analise.error.issues);

  try {
    await atualizarAniversario(analise.data);
  } catch (erro) {
    return { erro: mensagemDoErro(erro) };
  }

  revalidar();
  redirect("/aniversarios");
}

export async function mudarSituacaoAniversarioAction(formData: FormData): Promise<EstadoFormulario> {
  const analise = situacaoAniversarioSchema.safeParse(dadosDoFormulario(formData));
  if (!analise.success) return erroDeValidacao(analise.error.issues);

  try {
    await mudarSituacaoAniversario(analise.data.id, analise.data.ativo);
  } catch (erro) {
    return { erro: mensagemDoErro(erro) };
  }

  revalidar();
  return { erro: null };
}
