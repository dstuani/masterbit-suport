import { aniversariosNoPeriodo, hojeEmBrasilia, proximoAniversario, type Dia, type Ocorrencia } from "@/lib/aniversarios";
import { exigirPerfil, exigirPermissaoDeEscrita } from "@/lib/auth";
import type { DadosAniversario, DadosEdicaoAniversario } from "@/lib/schemas/aniversarios";
import { traduzirErro } from "@/lib/services/erros";
import { criarClienteServidor } from "@/lib/supabase/server";
import type { Tabelas } from "@/lib/types/database";

export type Aniversario = Tabelas<"aniversarios">;
export type AniversarioComProximo = Aniversario & { proximo: Ocorrencia };

export type FiltrosAniversarios = {
  busca?: string;
  situacao?: "ativos" | "inativos";
};

/**
 * A lista é pequena (pessoas que se quer lembrar), então a ordem por próximo
 * aniversário é calculada aqui, não no banco.
 */
export async function listarAniversarios(filtros: FiltrosAniversarios = {}): Promise<AniversarioComProximo[]> {
  await exigirPerfil();
  const supabase = await criarClienteServidor();

  let query = supabase
    .from("aniversarios")
    .select("*")
    .eq("ativo", filtros.situacao !== "inativos")
    .order("nome")
    .limit(2000);

  // O termo entra numa expressão do PostgREST: só letras, números, espaço, ponto e hífen passam.
  const termo = (filtros.busca ?? "").replace(/[^\p{L}\p{N} .\-]/gu, "").trim().slice(0, 60);
  if (termo.length > 0) query = query.ilike("nome", `%${termo}%`);

  const { data, error } = await query;
  if (error) throw new Error(traduzirErro(error.message));

  const hoje = hojeEmBrasilia();
  return (data ?? [])
    .map((pessoa) => ({ ...pessoa, proximo: proximoAniversario(pessoa.data_nascimento, hoje) }))
    .sort((a, b) => a.proximo.faltam - b.proximo.faltam || a.nome.localeCompare(b.nome, "pt-BR"));
}

/** Aniversariantes de hoje e dos próximos `dias` dias, para o Dashboard. */
export async function proximosAniversarios(dias: number): Promise<AniversarioComProximo[]> {
  const todos = await listarAniversarios();
  return todos.filter((p) => p.proximo.faltam <= dias);
}

export type AniversarioNoDia = { id: string; nome: string; whatsapp: string | null; idade: number; dia: Dia };

/** Aniversários que caem no período, um por dia, para entrar nos dias da Agenda. */
export async function aniversariosNaAgenda(de: Dia, ate: Dia): Promise<AniversarioNoDia[]> {
  const supabase = await criarClienteServidor();
  // Sem exigirPerfil: o papel "agenda" também abre a Agenda e, pelo RLS, simplesmente não recebe linhas.
  const { data, error } = await supabase
    .from("aniversarios")
    .select("id, nome, whatsapp, data_nascimento")
    .eq("ativo", true)
    .limit(2000);
  if (error) throw new Error(traduzirErro(error.message));

  return (data ?? []).flatMap((p) =>
    aniversariosNoPeriodo(p.data_nascimento, de, ate).map((o) => ({
      id: p.id,
      nome: p.nome,
      whatsapp: p.whatsapp,
      idade: o.idade,
      dia: { ano: o.ano, mes: o.mes, dia: o.dia },
    })),
  );
}

export async function obterAniversario(id: string): Promise<Aniversario | null> {
  await exigirPerfil();
  const supabase = await criarClienteServidor();
  const { data, error } = await supabase.from("aniversarios").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(traduzirErro(error.message));
  return data ?? null;
}

export async function criarAniversario(dados: DadosAniversario): Promise<Aniversario> {
  const perfil = await exigirPermissaoDeEscrita();
  const supabase = await criarClienteServidor();

  const { data, error } = await supabase
    .from("aniversarios")
    .insert({ ...dados, org_id: perfil.org_id, created_by: perfil.id })
    .select()
    .single();

  if (error) throw new Error(traduzirErro(error.message));
  return data;
}

export async function atualizarAniversario(dados: DadosEdicaoAniversario): Promise<void> {
  await exigirPermissaoDeEscrita();
  const supabase = await criarClienteServidor();
  const { id, ...campos } = dados;
  const { error } = await supabase.from("aniversarios").update(campos).eq("id", id);
  if (error) throw new Error(traduzirErro(error.message));
}

export async function mudarSituacaoAniversario(id: string, ativo: boolean): Promise<void> {
  await exigirPermissaoDeEscrita();
  const supabase = await criarClienteServidor();
  const { error } = await supabase.from("aniversarios").update({ ativo }).eq("id", id);
  if (error) throw new Error(traduzirErro(error.message));
}
