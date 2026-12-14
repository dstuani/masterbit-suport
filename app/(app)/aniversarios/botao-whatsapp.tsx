import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { linkParabens } from "@/lib/aniversarios";

/** Abre o WhatsApp com a mensagem de parabéns pronta. Sem telefone válido, não aparece. */
export function BotaoWhatsapp({
  nome,
  whatsapp,
  soIcone = false,
}: {
  nome: string;
  whatsapp: string | null;
  soIcone?: boolean;
}) {
  const link = linkParabens(nome, whatsapp);
  if (!link) return null;
  return (
    <Button asChild size={soIcone ? "icon" : "sm"} variant="outline">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Dar os parabéns a ${nome} pelo WhatsApp`}
        title="WhatsApp"
      >
        <MessageCircle />
        {soIcone ? null : "WhatsApp"}
      </a>
    </Button>
  );
}
