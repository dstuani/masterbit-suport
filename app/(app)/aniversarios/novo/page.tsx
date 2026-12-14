import { AvisoSupabase } from "@/components/layout/aviso-supabase";
import { PageHeader } from "@/components/layout/page-header";
import { exigirEscritaNaPagina } from "@/lib/auth";
import { supabaseConfigurado } from "@/lib/env";
import { FormularioAniversario } from "../formulario";

export const dynamic = "force-dynamic";
export const metadata = { title: "Novo aniversariante" };

export default async function NovoAniversarioPage() {
  await exigirEscritaNaPagina("/aniversarios");

  if (!supabaseConfigurado) {
    return (
      <>
        <PageHeader titulo="Novo aniversariante" />
        <AvisoSupabase />
      </>
    );
  }

  return (
    <>
      <PageHeader titulo="Novo aniversariante" />
      <FormularioAniversario />
    </>
  );
}
