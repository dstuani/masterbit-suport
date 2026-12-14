/**
 * Contas de aniversário, sem acesso ao banco: servem à tela, ao Dashboard e à Agenda.
 *
 * Datas de nascimento chegam como "AAAA-MM-DD" (coluna date) e são tratadas como dia
 * do calendário, sem fuso. "Hoje" é sempre o dia em Brasília: o servidor roda em UTC e,
 * das 21h à meia-noite, já estaria no dia seguinte.
 */

export type Dia = { ano: number; mes: number; dia: number };

const NO_FUSO = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Sao_Paulo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function hojeEmBrasilia(): Dia {
  const p = Object.fromEntries(NO_FUSO.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { ano: Number(p.year), mes: Number(p.month), dia: Number(p.day) };
}

export function lerData(valor: string): Dia {
  const [ano, mes, dia] = valor.slice(0, 10).split("-").map(Number);
  return { ano, mes, dia };
}

const ehBissexto = (ano: number) => (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;

/** Quem nasceu em 29/02 comemora em 28/02 nos anos que não são bissextos. */
function diaNoAno(nascimento: Dia, ano: number): Dia {
  if (nascimento.mes === 2 && nascimento.dia === 29 && !ehBissexto(ano)) return { ano, mes: 2, dia: 28 };
  return { ano, mes: nascimento.mes, dia: nascimento.dia };
}

const emDias = (d: Dia) => Date.UTC(d.ano, d.mes - 1, d.dia) / 86_400_000;

export type Ocorrencia = Dia & {
  /** Dias até o aniversário: 0 é hoje. */
  faltam: number;
  /** Idade que a pessoa completa nesse dia. */
  idade: number;
};

/** O próximo aniversário a partir de hoje (inclusive). */
export function proximoAniversario(dataNascimento: string, hoje: Dia = hojeEmBrasilia()): Ocorrencia {
  const nascimento = lerData(dataNascimento);
  let alvo = diaNoAno(nascimento, hoje.ano);
  if (emDias(alvo) < emDias(hoje)) alvo = diaNoAno(nascimento, hoje.ano + 1);
  return { ...alvo, faltam: emDias(alvo) - emDias(hoje), idade: alvo.ano - nascimento.ano };
}

/** Aniversários que caem entre duas datas (inclusive), para a Agenda. */
export function aniversariosNoPeriodo(dataNascimento: string, de: Dia, ate: Dia): (Dia & { idade: number })[] {
  const nascimento = lerData(dataNascimento);
  const resultado: (Dia & { idade: number })[] = [];
  for (let ano = de.ano; ano <= ate.ano; ano++) {
    const alvo = diaNoAno(nascimento, ano);
    if (emDias(alvo) >= emDias(de) && emDias(alvo) <= emDias(ate) && ano >= nascimento.ano) {
      resultado.push({ ...alvo, idade: ano - nascimento.ano });
    }
  }
  return resultado;
}

/** Só os dígitos, com o 55 do Brasil quando o número veio sem ele. Nulo se não parecer telefone. */
export function numeroWhatsapp(telefone: string | null | undefined): string | null {
  const digitos = (telefone ?? "").replace(/\D/g, "");
  if (digitos.length === 10 || digitos.length === 11) return `55${digitos}`;
  if (digitos.length >= 12 && digitos.length <= 13) return digitos;
  return null;
}

export function linkParabens(nome: string, telefone: string | null | undefined): string | null {
  const numero = numeroWhatsapp(telefone);
  if (!numero) return null;
  const primeiroNome = nome.trim().split(/\s+/)[0];
  const mensagem = `Feliz aniversário, ${primeiroNome}! Muita saúde, paz e sucesso. Um grande abraço!`;
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

export const MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export const doisDigitos = (n: number) => String(n).padStart(2, "0");
