"use client";

import { useActionState, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { atualizarAniversarioAction, criarAniversarioAction, mudarSituacaoAniversarioAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Campo } from "@/components/ui/campo";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { estadoInicial } from "@/lib/forms";
import type { Aniversario } from "@/lib/services/aniversarios";

function Mensagem({ texto }: { texto?: string | null }) {
  if (!texto) return null;
  return (
    <p role="alert" className="text-xs text-red-600 dark:text-red-400">
      {texto}
    </p>
  );
}

export function FormularioAniversario({ pessoa }: { pessoa?: Aniversario }) {
  const editando = Boolean(pessoa);
  const [estado, acao, pendente] = useActionState(
    editando ? atualizarAniversarioAction : criarAniversarioAction,
    estadoInicial,
  );
  const erroDe = (campo: string) => estado.campos?.[campo];

  return (
    <form action={acao} className="flex flex-col gap-4">
      {pessoa ? <input type="hidden" name="id" value={pessoa.id} /> : null}

      <Card>
        <CardContent className="grid gap-4 p-5 sm:grid-cols-2">
          <Campo id="nome" rotulo="Nome" obrigatorio className="sm:col-span-2">
            <Input id="nome" name="nome" defaultValue={pessoa?.nome ?? ""} maxLength={120} autoComplete="off" />
            <Mensagem texto={erroDe("nome")} />
          </Campo>

          <Campo id="data_nascimento" rotulo="Data de nascimento" obrigatorio>
            <Input
              id="data_nascimento"
              name="data_nascimento"
              type="date"
              min="1900-01-01"
              defaultValue={pessoa?.data_nascimento ?? ""}
            />
            <Mensagem texto={erroDe("data_nascimento")} />
          </Campo>

          <Campo id="whatsapp" rotulo="WhatsApp" dica="Com DDD. Sem ele, o botão de parabéns não aparece.">
            <Input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              defaultValue={pessoa?.whatsapp ?? ""}
              maxLength={30}
              placeholder="(11) 98765-4321"
            />
            <Mensagem texto={erroDe("whatsapp")} />
          </Campo>
        </CardContent>
      </Card>

      {estado.erro ? (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {estado.erro}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={pendente}>
          {pendente ? "Salvando…" : editando ? "Salvar alterações" : "Cadastrar"}
        </Button>
        <Button asChild variant="outline">
          <Link href="/aniversarios">Cancelar</Link>
        </Button>
        {pessoa ? <BotaoSituacao id={pessoa.id} ativo={pessoa.ativo} /> : null}
      </div>
    </form>
  );
}

/** Desativar tira a pessoa da lista, do Dashboard e da Agenda; reativar traz de volta. */
function BotaoSituacao({ id, ativo }: { id: string; ativo: boolean }) {
  const router = useRouter();
  const [confirmando, setConfirmando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [pendente, iniciar] = useTransition();

  function enviar() {
    setErro(null);
    iniciar(async () => {
      const dados = new FormData();
      dados.set("id", id);
      dados.set("ativo", ativo ? "false" : "true");
      const resultado = await mudarSituacaoAniversarioAction(dados);
      if (resultado.erro) setErro(resultado.erro);
      else router.push(ativo ? "/aniversarios" : "/aniversarios?situacao=inativos");
    });
  }

  if (!ativo) {
    return (
      <>
        <Button type="button" variant="outline" disabled={pendente} onClick={enviar}>
          {pendente ? "Reativando…" : "Reativar"}
        </Button>
        {erro ? <Mensagem texto={erro} /> : null}
      </>
    );
  }

  return (
    <div className="ml-auto flex flex-wrap items-center gap-2">
      {confirmando ? (
        <>
          <span className="text-xs text-red-600 dark:text-red-400">Desativar esta pessoa?</span>
          <Button type="button" variant="destructive" disabled={pendente} onClick={enviar}>
            {pendente ? "Desativando…" : "Desativar"}
          </Button>
          <Button type="button" variant="ghost" disabled={pendente} onClick={() => setConfirmando(false)}>
            Manter
          </Button>
        </>
      ) : (
        <Button type="button" variant="ghost" onClick={() => setConfirmando(true)}>
          Excluir
        </Button>
      )}
      {erro ? <Mensagem texto={erro} /> : null}
    </div>
  );
}
