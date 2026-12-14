import { notFound } from "next/navigation";

import { AvisoSupabase } from "@/components/layout/aviso-supabase";
import { PageHeader } from "@/components/layout/page-header";
import { exigirEscritaNaPagina } from "@/lib/auth";
import { supabaseConfigurado } from "@/lib/env";
import { obterAniversario } from "@/lib/services/aniversarios";
import { FormularioAniversario } from "../../formulario";

export const dynamic = "force-dynamic";
export const metadata = { title: "Editar aniversariante" };

export default async function EditarAniversarioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await exigirEscritaNaPagina("/aniversarios");

  if (!supabaseConfigurado) {
    return (
      <>
        <PageHeader titulo="Editar aniversariante" />
        <AvisoSupabase />
      </>
    );
  }

  const pessoa = await obterAniversario(id);
  if (!pessoa) notFound();

  return (
    <>
      <PageHeader
        titulo="Editar aniversariante"
        descricao={pessoa.ativo ? pessoa.nome : `${pessoa.nome} (desativado)`}
      />
      <FormularioAniversario pessoa={pessoa} />
    </>
  );
}
