import { z } from "zod";

import { numeroWhatsapp } from "@/lib/aniversarios";

export const aniversarioSchema = z.object({
  nome: z.string().trim().min(2, "Informe o nome").max(120, "Use até 120 caracteres"),
  data_nascimento: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Informe a data de nascimento")
    .refine((valor) => {
      const data = new Date(`${valor}T12:00:00Z`);
      return !Number.isNaN(data.getTime()) && data.toISOString().startsWith(valor);
    }, "Data inválida")
    .refine((valor) => valor >= "1900-01-01", "Data inválida")
    .refine((valor) => new Date(`${valor}T00:00:00-03:00`).getTime() <= Date.now(), "A data não pode estar no futuro"),
  whatsapp: z
    .string()
    .trim()
    .optional()
    .transform((valor) => (valor && valor.length > 0 ? valor : null))
    .refine((valor) => valor === null || numeroWhatsapp(valor) !== null, "Use DDD + número, ex.: (11) 98765-4321"),
});

export type DadosAniversario = z.infer<typeof aniversarioSchema>;

export const edicaoAniversarioSchema = aniversarioSchema.extend({ id: z.uuid() });
export type DadosEdicaoAniversario = z.infer<typeof edicaoAniversarioSchema>;

export const situacaoAniversarioSchema = z.object({
  id: z.uuid(),
  ativo: z.enum(["true", "false"]).transform((v) => v === "true"),
});
