-- ─────────────────────────────────────────────────────────────────────────────
-- Aniversários: lista própria de pessoas para lembrar de dar os parabéns.
--
-- Não depende de cliente nem de contato. Aparece numa tela própria, no Dashboard
-- (hoje e os próximos 7 dias) e nos dias da Agenda. O telefone serve para o botão
-- de WhatsApp. Excluir é desativar (ativo = false), como nos contatos.
-- Papéis restritos (solicitante e agenda) ficam de fora: org_atual() é NULL para eles.
-- ─────────────────────────────────────────────────────────────────────────────

create table aniversarios (
  id               uuid primary key default gen_random_uuid(),
  org_id           uuid not null references organizacoes (id) on delete cascade,
  nome             text not null,
  data_nascimento  date not null,
  whatsapp         text,
  ativo            boolean not null default true,
  created_by       uuid references profiles (id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),

  constraint aniversarios_nome_valido check (length(btrim(nome)) between 1 and 120),
  constraint aniversarios_data_valida check (data_nascimento >= date '1900-01-01'),
  constraint aniversarios_whatsapp_valido check (whatsapp is null or length(whatsapp) <= 30)
);

create index aniversarios_org on aniversarios (org_id) where ativo;

create trigger aniversarios_updated_at
  before update on aniversarios
  for each row execute function definir_updated_at();

alter table aniversarios enable row level security;

create policy aniversarios_ler on aniversarios
  for select using (org_id = org_atual());
create policy aniversarios_escrever on aniversarios
  for all using (org_id = org_atual() and pode_escrever())
  with check (org_id = org_atual() and pode_escrever());
