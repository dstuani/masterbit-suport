/**
 * Traduz violações de constraint do Postgres em mensagens para o usuário.
 *
 * As constraints são a última linha de defesa e disparam mesmo quando o Zod
 * passou (concorrência, dado antigo, escrita por outra via). Sem esta tradução o
 * formulário mostraria a mensagem crua do banco.
 */
const TRADUCOES: [string, string][] = [
  ["clientes_documento_por_org", "Já existe um cliente com este CPF/CNPJ."],
  ["clientes_codigo_por_org", "Já existe um cliente com este código."],
  ["clientes_uf_valida", "UF inválida."],
  ["filiais_matriz_unica", "Este cliente já tem uma filial marcada como matriz."],
  ["filiais_codigo_por_cliente", "Já existe uma filial com este código neste cliente."],
  ["contatos_principal_unico", "Este cliente já tem um contato principal."],
  ["clientes_sistemas_unico", "Este sistema já está registrado para este cliente nesta filial."],
  ["clientes_sistemas_licencas_positivas", "A quantidade de licenças deve ser maior que zero."],
  ["sistemas_nome_por_org", "Já existe um sistema com este nome."],
  ["categorias_nome_por_org", "Já existe uma categoria com este nome."],
  ["categorias_cor_hex", "Cor inválida: use o formato #RRGGBB."],
  ["subcategorias_nome_por_categoria", "Já existe uma subcategoria com este nome."],
  ["subcategorias_sla_positivo", "O SLA deve ser maior que zero."],
  ["atendimentos_resolvido_tem_solucao", "Registre a solução antes de resolver o atendimento."],
  ["pendencias_tem_origem", "A pendência precisa estar ligada a um atendimento ou a um cliente."],
  ["pendencias_terceiro_identificado", "Informe quem é o terceiro responsável."],
  ["eventos_intervalo_valido", "O término do evento não pode ser antes do início."],
  ["equipamentos_nome_valido", "O nome do equipamento deve ter até 120 caracteres."],
  ["equipamentos_identificador_por_cliente", "Esta máquina já está cadastrada neste cliente."],
  ["manutencoes_descricao_valida", "Descreva a manutenção (até 4.000 caracteres)."],
  ["manutencoes_tempo_valido", "O tempo deve ficar entre 0 e 10.080 minutos (7 dias)."],
  ["manutencoes_troca_tem_peca", "Na troca de peça, informe a peça retirada ou a instalada."],
  ["manutencoes_tipo_valido", "Tipo de manutenção inválido."],
  ["aniversarios_nome_valido", "Informe o nome (até 120 caracteres)."],
  ["aniversarios_data_valida", "Data de nascimento inválida."],
  ["aniversarios_whatsapp_valido", "O WhatsApp deve ter até 30 caracteres."],
  ["conhecimentos_tipo_valido", "Escolha a sessão: Configurações ou Select."],
  ["conhecimentos_titulo_valido", "O título deve ter até 160 caracteres."],
  ["conhecimentos_descricao_valida", "A descrição deve ter até 4.000 caracteres."],
  ["conhecimentos_comando_valido", "Informe o comando (até 20.000 caracteres)."],
  ["manutencoes_custo_valido", "Custo inválido."],
  ["manutencoes_pecas_tamanho", "O nome da peça deve ter até 200 caracteres."],
  ["equipamentos_rustdesk_id_valido", "ID do RustDesk inválido: use só letras, números, hífen ou sublinhado (6 a 32)."],
  ["acesso_config_valida", "Configuração do RustDesk inválida. Cole o texto exportado pelo RustDesk."],
  ["acesso_senha_valida", "Senha do RustDesk inválida: 8 a 64 caracteres, sem espaço, aspas, acento ou $."],
  ["profiles_solicitante_tem_cliente", "Usuário solicitante precisa estar ligado a um cliente. Crie um usuário novo para isso."],
  ["violates foreign key constraint", "Existe registro dependente que impede esta operação."],
  ["row-level security", "Sem permissão para esta operação."],
];

export function traduzirErro(mensagem: string) {
  for (const [marca, texto] of TRADUCOES) {
    if (mensagem.includes(marca)) return texto;
  }
  return mensagem;
}
