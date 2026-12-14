import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { linkParabens } from "@/lib/aniversarios";

/** Abre o WhatsApp com a mensagem de parabéns pronta. Sem telefone válido, não aparece. */
export function BotaoWhatsapp({ nome, whatsapp }: { nome: string; whatsapp: string | null }) {
  const link = linkParabens(nome, whatsapp);
  if (!link) return null;
  return (
    <Button asChild size="sm" variant="outline">
      <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`Dar os parabéns a ${nome} pelo WhatsApp`}>
        <MessageCircle />
        WhatsApp
      </a>
    </Button>
  );
}
