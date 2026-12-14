import Link from "next/link";
import { Cake, Pencil, Plus, Search } from "lucide-react";

import { AvisoSupabase } from "@/components/layout/aviso-supabase";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { doisDigitos, hojeEmBrasilia, MESES } from "@/lib/aniversarios";
import { podeEscreverAgora } from "@/lib/auth";
import { supabaseConfigurado } from "@/lib/env";
import { listarAniversarios, type AniversarioComProximo } from "@/lib/services/aniversarios";
import { BotaoWhatsapp } from "./botao-whatsapp";

export const dynamic = "force-dynamic";
export const metadata = { title: "Aniversários" };

export default async function AniversariosPage({
  searchParams,
}: {
  searchParams: Promise<{ busca?: string; situacao?: string }>;
}) {
  const params = await searchParams;

  if (!supabaseConfigurado) {
    return (
      <>
        <PageHeader titulo="Aniversários" />
        <AvisoSupabase />
      </>
    );
  }

  const situacao = params.situacao === "inativos" ? "inativos" : "ativos";
  const [pessoas, podeEditar] = await Promise.all([
    listarAniversarios({ busca: params.busca, situacao }),
    podeEscreverAgora(),
  ]);
  const filtrando = Boolean(params.busca || situacao === "inativos");
  const grupos = agruparPorMes(pessoas);

  return (
    <>
      <PageHeader
        titulo="Aniversários"
        descricao="Do mais próximo ao mais distante. Hoje e os próximos 7 dias também aparecem no Dashboard e na Agenda."
        acoes={
          podeEditar ? (
            <Button asChild size="sm">
              <Link href="/aniversarios/novo">
                <Plus />
                Novo aniversariante
              </Link>
            </Button>
          ) : null
        }
      />

      {/* GET simples: os filtros ficam na URL e a página funciona sem JavaScript. */}
      <form className="mb-4 grid gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            name="busca"
            defaultValue={params.busca ?? ""}
            placeholder="Buscar por nome"
            aria-label="Buscar aniversariante"
            className="pl-8"
          />
        </div>
        <Select name="situacao" defaultValue={situacao} aria-label="Situação">
          <option value="ativos">Ativos</option>
          <option value="inativos">Desativados</option>
        </Select>
        <div className="flex gap-2">
          <Button type="submit" variant="outline">
            Filtrar
          </Button>
          {filtrando ? (
            <Button asChild variant="ghost">
              <Link href="/aniversarios">Limpar</Link>
            </Button>
          ) : null}
        </div>
      </form>

      {pessoas.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-10 text-center">
            <Cake className="size-8 text-muted-foreground" />
            {filtrando ? (
              <p className="text-sm text-muted-foreground">Ninguém encontrado com esses filtros.</p>
            ) : (
              <>
                <p className="text-sm font-medium">Nenhum aniversário cadastrado</p>
                {podeEditar ? (
                  <Button asChild size="sm">
                    <Link href="/aniversarios/novo">
                      <Plus />
                      Novo aniversariante
                    </Link>
                  </Button>
                ) : null}
              </>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {grupos.map((g) => (
            <section key={g.chave}>
              <h2 className="mb-2 text-sm font-medium text-muted-foreground">{g.rotulo}</h2>
              <Card className="overflow-hidden">
                <ul>
                  {g.pessoas.map((p) => (
                    <LinhaPessoa key={p.id} pessoa={p} podeEditar={podeEditar} />
                  ))}
                </ul>
              </Card>
            </section>
          ))}
        </div>
      )}
    </>
  );
}

function LinhaPessoa({ pessoa, podeEditar }: { pessoa: AniversarioComProximo; podeEditar: boolean }) {
  const { proximo } = pessoa;

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border px-4 py-2.5 last:border-0">
      <span className="w-12 shrink-0 font-mono text-sm tabular-nums">
        {doisDigitos(proximo.dia)}/{doisDigitos(proximo.mes)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
          {pessoa.nome}
          {pessoa.ativo && proximo.faltam === 0 ? (
            <Badge className="bg-primary text-primary-foreground">Hoje</Badge>
          ) : pessoa.ativo && proximo.faltam === 1 ? (
            <Badge>Amanhã</Badge>
          ) : null}
        </p>
        <p className="text-xs text-muted-foreground">
          {proximo.faltam === 0 ? "Faz" : "Vai fazer"} {proximo.idade} {proximo.idade === 1 ? "ano" : "anos"}
          {proximo.faltam > 1 ? ` · em ${proximo.faltam} dias` : ""}
        </p>
      </div>
      <div className="flex gap-1">
        <BotaoWhatsapp nome={pessoa.nome} whatsapp={pessoa.whatsapp} />
        {podeEditar ? (
          <Button asChild size="sm" variant="ghost">
            <Link href={`/aniversarios/${pessoa.id}/editar`}>
              <Pencil />
              Editar
            </Link>
          </Button>
        ) : null}
      </div>
    </li>
  );
}

type Grupo = { chave: string; rotulo: string; pessoas: AniversarioComProximo[] };

/** Um bloco por mês do próximo aniversário, na ordem em que acontecem. */
function agruparPorMes(pessoas: AniversarioComProximo[]): Grupo[] {
  const anoAtual = hojeEmBrasilia().ano;
  const grupos: Grupo[] = [];
  for (const p of pessoas) {
    const chave = `${p.proximo.ano}-${p.proximo.mes}`;
    let grupo = grupos.at(-1);
    if (!grupo || grupo.chave !== chave) {
      const nomeMes = MESES[p.proximo.mes - 1];
      grupo = { chave, rotulo: p.proximo.ano > anoAtual ? `${nomeMes} de ${p.proximo.ano}` : nomeMes, pessoas: [] };
      grupos.push(grupo);
    }
    grupo.pessoas.push(p);
  }
  return grupos;
}
