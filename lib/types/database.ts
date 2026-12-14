/**
 * Tipos do banco — GERADO AUTOMATICAMENTE. Não edite à mão.
 *
 * Fonte: supabase/migrations/. Regenerar com `npm run db:types:local`
 * (offline) ou `npm run db:types` (a partir do projeto Supabase linkado).
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      acesso_remoto_config: {
        Row: {
          org_id: string;
          rustdesk_config: string;
          updated_at: string;
        };
        Insert: {
          org_id: string;
          rustdesk_config: string;
          updated_at?: string;
        };
        Update: {
          org_id?: string;
          rustdesk_config?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "acesso_remoto_config_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: true;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      agenda_eventos: {
        Row: {
          id: string;
          org_id: string;
          titulo: string;
          descricao: string | null;
          tipo: "retorno" | "visita" | "reuniao" | "tarefa" | "lembrete" | "manutencao_preventiva";
          cliente_id: string | null;
          atendimento_id: string | null;
          pendencia_id: string | null;
          responsavel_id: string | null;
          inicio: string;
          fim: string | null;
          dia_inteiro: boolean;
          local: string | null;
          status: "agendado" | "confirmado" | "realizado" | "cancelado" | "remarcado";
          lembrete_minutos: number | null;
          recorrencia: string | null;
          resultado: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          titulo: string;
          descricao?: string | null;
          tipo?: "retorno" | "visita" | "reuniao" | "tarefa" | "lembrete" | "manutencao_preventiva";
          cliente_id?: string | null;
          atendimento_id?: string | null;
          pendencia_id?: string | null;
          responsavel_id?: string | null;
          inicio: string;
          fim?: string | null;
          dia_inteiro?: boolean;
          local?: string | null;
          status?: "agendado" | "confirmado" | "realizado" | "cancelado" | "remarcado";
          lembrete_minutos?: number | null;
          recorrencia?: string | null;
          resultado?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          titulo?: string;
          descricao?: string | null;
          tipo?: "retorno" | "visita" | "reuniao" | "tarefa" | "lembrete" | "manutencao_preventiva";
          cliente_id?: string | null;
          atendimento_id?: string | null;
          pendencia_id?: string | null;
          responsavel_id?: string | null;
          inicio?: string;
          fim?: string | null;
          dia_inteiro?: boolean;
          local?: string | null;
          status?: "agendado" | "confirmado" | "realizado" | "cancelado" | "remarcado";
          lembrete_minutos?: number | null;
          recorrencia?: string | null;
          resultado?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "agenda_eventos_atendimento_id_fkey";
            columns: ["atendimento_id"];
            isOneToOne: false;
            referencedRelation: "atendimentos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "agenda_eventos_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "agenda_eventos_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "agenda_eventos_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "agenda_eventos_pendencia_id_fkey";
            columns: ["pendencia_id"];
            isOneToOne: false;
            referencedRelation: "pendencias";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "agenda_eventos_responsavel_id_fkey";
            columns: ["responsavel_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      aniversarios: {
        Row: {
          id: string;
          org_id: string;
          nome: string;
          data_nascimento: string;
          whatsapp: string | null;
          ativo: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          nome: string;
          data_nascimento: string;
          whatsapp?: string | null;
          ativo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          nome?: string;
          data_nascimento?: string;
          whatsapp?: string | null;
          ativo?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "aniversarios_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "aniversarios_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      atendimento_anexos: {
        Row: {
          id: string;
          org_id: string;
          atendimento_id: string;
          caminho: string;
          nome_original: string;
          tipo_mime: string;
          tamanho_bytes: number;
          enviado_por: string | null;
          removido_em: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          atendimento_id: string;
          caminho: string;
          nome_original: string;
          tipo_mime: string;
          tamanho_bytes: number;
          enviado_por?: string | null;
          removido_em?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          atendimento_id?: string;
          caminho?: string;
          nome_original?: string;
          tipo_mime?: string;
          tamanho_bytes?: number;
          enviado_por?: string | null;
          removido_em?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "atendimento_anexos_atendimento_id_fkey";
            columns: ["atendimento_id"];
            isOneToOne: false;
            referencedRelation: "atendimentos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimento_anexos_enviado_por_fkey";
            columns: ["enviado_por"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimento_anexos_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      atendimento_interacoes: {
        Row: {
          id: string;
          org_id: string;
          atendimento_id: string;
          autor_id: string | null;
          tipo: "nota" | "ligacao" | "email" | "whatsapp" | "acesso_remoto" | "visita" | "mudanca_status" | "anexo" | "sistema";
          conteudo: string | null;
          status_anterior: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado" | null;
          status_novo: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado" | null;
          tempo_gasto_minutos: number;
          anexos: Json;
          visivel_cliente: boolean;
          ocorrido_em: string;
          created_at: string;
          editado_em: string | null;
          removido_em: string | null;
        };
        Insert: {
          id?: string;
          org_id: string;
          atendimento_id: string;
          autor_id?: string | null;
          tipo?: "nota" | "ligacao" | "email" | "whatsapp" | "acesso_remoto" | "visita" | "mudanca_status" | "anexo" | "sistema";
          conteudo?: string | null;
          status_anterior?: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado" | null;
          status_novo?: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado" | null;
          tempo_gasto_minutos?: number;
          anexos?: Json;
          visivel_cliente?: boolean;
          ocorrido_em?: string;
          created_at?: string;
          editado_em?: string | null;
          removido_em?: string | null;
        };
        Update: {
          id?: string;
          org_id?: string;
          atendimento_id?: string;
          autor_id?: string | null;
          tipo?: "nota" | "ligacao" | "email" | "whatsapp" | "acesso_remoto" | "visita" | "mudanca_status" | "anexo" | "sistema";
          conteudo?: string | null;
          status_anterior?: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado" | null;
          status_novo?: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado" | null;
          tempo_gasto_minutos?: number;
          anexos?: Json;
          visivel_cliente?: boolean;
          ocorrido_em?: string;
          created_at?: string;
          editado_em?: string | null;
          removido_em?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "atendimento_interacoes_atendimento_id_fkey";
            columns: ["atendimento_id"];
            isOneToOne: false;
            referencedRelation: "atendimentos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimento_interacoes_autor_id_fkey";
            columns: ["autor_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimento_interacoes_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      atendimentos: {
        Row: {
          id: string;
          org_id: string;
          numero: string;
          cliente_id: string;
          filial_id: string | null;
          contato_id: string | null;
          sistema_id: string | null;
          categoria_id: string | null;
          subcategoria_id: string | null;
          responsavel_id: string | null;
          titulo: string;
          descricao: string | null;
          canal: "telefone" | "whatsapp" | "email" | "presencial" | "acesso_remoto" | "chat" | "interno";
          tipo: "duvida" | "erro" | "treinamento" | "implantacao" | "melhoria" | "manutencao" | "consultoria";
          status: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado";
          prioridade: "baixa" | "media" | "alta" | "urgente";
          solucao: string | null;
          causa_raiz: string | null;
          aguardando_o_que: string | null;
          iniciado_em: string;
          finalizado_em: string | null;
          tempo_gasto_minutos: number;
          faturavel: boolean;
          valor: number | null;
          tags: string[];
          created_by: string | null;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
          busca: string | null;
        };
        Insert: {
          id?: string;
          org_id: string;
          numero?: string;
          cliente_id: string;
          filial_id?: string | null;
          contato_id?: string | null;
          sistema_id?: string | null;
          categoria_id?: string | null;
          subcategoria_id?: string | null;
          responsavel_id?: string | null;
          titulo: string;
          descricao?: string | null;
          canal?: "telefone" | "whatsapp" | "email" | "presencial" | "acesso_remoto" | "chat" | "interno";
          tipo?: "duvida" | "erro" | "treinamento" | "implantacao" | "melhoria" | "manutencao" | "consultoria";
          status?: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado";
          prioridade?: "baixa" | "media" | "alta" | "urgente";
          solucao?: string | null;
          causa_raiz?: string | null;
          aguardando_o_que?: string | null;
          iniciado_em?: string;
          finalizado_em?: string | null;
          tempo_gasto_minutos?: number;
          faturavel?: boolean;
          valor?: number | null;
          tags?: string[];
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          numero?: string;
          cliente_id?: string;
          filial_id?: string | null;
          contato_id?: string | null;
          sistema_id?: string | null;
          categoria_id?: string | null;
          subcategoria_id?: string | null;
          responsavel_id?: string | null;
          titulo?: string;
          descricao?: string | null;
          canal?: "telefone" | "whatsapp" | "email" | "presencial" | "acesso_remoto" | "chat" | "interno";
          tipo?: "duvida" | "erro" | "treinamento" | "implantacao" | "melhoria" | "manutencao" | "consultoria";
          status?: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado";
          prioridade?: "baixa" | "media" | "alta" | "urgente";
          solucao?: string | null;
          causa_raiz?: string | null;
          aguardando_o_que?: string | null;
          iniciado_em?: string;
          finalizado_em?: string | null;
          tempo_gasto_minutos?: number;
          faturavel?: boolean;
          valor?: number | null;
          tags?: string[];
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "atendimentos_categoria_id_fkey";
            columns: ["categoria_id"];
            isOneToOne: false;
            referencedRelation: "categorias";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimentos_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimentos_contato_id_fkey";
            columns: ["contato_id"];
            isOneToOne: false;
            referencedRelation: "cliente_contatos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimentos_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimentos_filial_id_fkey";
            columns: ["filial_id"];
            isOneToOne: false;
            referencedRelation: "filiais";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimentos_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimentos_responsavel_id_fkey";
            columns: ["responsavel_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimentos_sistema_id_fkey";
            columns: ["sistema_id"];
            isOneToOne: false;
            referencedRelation: "sistemas";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimentos_subcategoria_id_fkey";
            columns: ["subcategoria_id"];
            isOneToOne: false;
            referencedRelation: "subcategorias";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "atendimentos_updated_by_fkey";
            columns: ["updated_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      audit_logs: {
        Row: {
          id: number;
          org_id: string | null;
          actor_id: string | null;
          tabela: string;
          registro_id: string | null;
          acao: "INSERT" | "UPDATE" | "DELETE";
          dados_antes: Json | null;
          dados_depois: Json | null;
          campos_alterados: string[] | null;
          created_at: string;
        };
        Insert: {
          id?: number;
          org_id?: string | null;
          actor_id?: string | null;
          tabela: string;
          registro_id?: string | null;
          acao: "INSERT" | "UPDATE" | "DELETE";
          dados_antes?: Json | null;
          dados_depois?: Json | null;
          campos_alterados?: string[] | null;
          created_at?: string;
        };
        Update: {
          id?: number;
          org_id?: string | null;
          actor_id?: string | null;
          tabela?: string;
          registro_id?: string | null;
          acao?: "INSERT" | "UPDATE" | "DELETE";
          dados_antes?: Json | null;
          dados_depois?: Json | null;
          campos_alterados?: string[] | null;
          created_at?: string;
        };
        Relationships: [];
      };
      categorias: {
        Row: {
          id: string;
          org_id: string;
          nome: string;
          cor: string;
          icone: string | null;
          ordem: number;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          nome: string;
          cor?: string;
          icone?: string | null;
          ordem?: number;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          nome?: string;
          cor?: string;
          icone?: string | null;
          ordem?: number;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "categorias_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      cliente_acesso_remoto: {
        Row: {
          cliente_id: string;
          org_id: string;
          senha: string;
          updated_at: string;
        };
        Insert: {
          cliente_id: string;
          org_id: string;
          senha: string;
          updated_at?: string;
        };
        Update: {
          cliente_id?: string;
          org_id?: string;
          senha?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cliente_acesso_remoto_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: true;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "cliente_acesso_remoto_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      cliente_contatos: {
        Row: {
          id: string;
          org_id: string;
          cliente_id: string;
          filial_id: string | null;
          nome: string;
          cargo: string | null;
          setor: string | null;
          email: string | null;
          telefone: string | null;
          whatsapp: string | null;
          principal: boolean;
          observacoes: string | null;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          cliente_id: string;
          filial_id?: string | null;
          nome: string;
          cargo?: string | null;
          setor?: string | null;
          email?: string | null;
          telefone?: string | null;
          whatsapp?: string | null;
          principal?: boolean;
          observacoes?: string | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          cliente_id?: string;
          filial_id?: string | null;
          nome?: string;
          cargo?: string | null;
          setor?: string | null;
          email?: string | null;
          telefone?: string | null;
          whatsapp?: string | null;
          principal?: boolean;
          observacoes?: string | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cliente_contatos_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: true;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "cliente_contatos_filial_id_fkey";
            columns: ["filial_id"];
            isOneToOne: false;
            referencedRelation: "filiais";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "cliente_contatos_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      clientes: {
        Row: {
          id: string;
          org_id: string;
          codigo: string | null;
          razao_social: string;
          nome_fantasia: string | null;
          tipo: "PJ" | "PF";
          documento: string | null;
          status: "ativo" | "inativo" | "prospect";
          segmento: string | null;
          cep: string | null;
          logradouro: string | null;
          numero: string | null;
          complemento: string | null;
          bairro: string | null;
          cidade: string | null;
          uf: string | null;
          email: string | null;
          telefone: string | null;
          site: string | null;
          contrato_tipo: "avulso" | "mensal" | "pacote_horas";
          horas_contratadas: number | null;
          observacoes: string | null;
          tags: string[];
          created_by: string | null;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          codigo?: string | null;
          razao_social: string;
          nome_fantasia?: string | null;
          tipo?: "PJ" | "PF";
          documento?: string | null;
          status?: "ativo" | "inativo" | "prospect";
          segmento?: string | null;
          cep?: string | null;
          logradouro?: string | null;
          numero?: string | null;
          complemento?: string | null;
          bairro?: string | null;
          cidade?: string | null;
          uf?: string | null;
          email?: string | null;
          telefone?: string | null;
          site?: string | null;
          contrato_tipo?: "avulso" | "mensal" | "pacote_horas";
          horas_contratadas?: number | null;
          observacoes?: string | null;
          tags?: string[];
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          codigo?: string | null;
          razao_social?: string;
          nome_fantasia?: string | null;
          tipo?: "PJ" | "PF";
          documento?: string | null;
          status?: "ativo" | "inativo" | "prospect";
          segmento?: string | null;
          cep?: string | null;
          logradouro?: string | null;
          numero?: string | null;
          complemento?: string | null;
          bairro?: string | null;
          cidade?: string | null;
          uf?: string | null;
          email?: string | null;
          telefone?: string | null;
          site?: string | null;
          contrato_tipo?: "avulso" | "mensal" | "pacote_horas";
          horas_contratadas?: number | null;
          observacoes?: string | null;
          tags?: string[];
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "clientes_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "clientes_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "clientes_updated_by_fkey";
            columns: ["updated_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      clientes_sistemas: {
        Row: {
          id: string;
          org_id: string;
          cliente_id: string;
          sistema_id: string;
          filial_id: string | null;
          versao_instalada: string | null;
          data_implantacao: string | null;
          ambiente: "producao" | "homologacao" | "teste";
          licencas: number | null;
          dados_acesso: Json;
          observacoes: string | null;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          cliente_id: string;
          sistema_id: string;
          filial_id?: string | null;
          versao_instalada?: string | null;
          data_implantacao?: string | null;
          ambiente?: "producao" | "homologacao" | "teste";
          licencas?: number | null;
          dados_acesso?: Json;
          observacoes?: string | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          cliente_id?: string;
          sistema_id?: string;
          filial_id?: string | null;
          versao_instalada?: string | null;
          data_implantacao?: string | null;
          ambiente?: "producao" | "homologacao" | "teste";
          licencas?: number | null;
          dados_acesso?: Json;
          observacoes?: string | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "clientes_sistemas_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "clientes_sistemas_filial_id_fkey";
            columns: ["filial_id"];
            isOneToOne: false;
            referencedRelation: "filiais";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "clientes_sistemas_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "clientes_sistemas_sistema_id_fkey";
            columns: ["sistema_id"];
            isOneToOne: false;
            referencedRelation: "sistemas";
            referencedColumns: ["id"];
          },
        ];
      };
      coleta_chaves: {
        Row: {
          id: string;
          org_id: string;
          cliente_id: string;
          hash: string;
          prefixo: string;
          descricao: string | null;
          criada_por: string | null;
          criada_em: string;
          revogada_em: string | null;
          ultimo_uso_em: string | null;
          usos: number;
        };
        Insert: {
          id?: string;
          org_id: string;
          cliente_id: string;
          hash: string;
          prefixo: string;
          descricao?: string | null;
          criada_por?: string | null;
          criada_em?: string;
          revogada_em?: string | null;
          ultimo_uso_em?: string | null;
          usos?: number;
        };
        Update: {
          id?: string;
          org_id?: string;
          cliente_id?: string;
          hash?: string;
          prefixo?: string;
          descricao?: string | null;
          criada_por?: string | null;
          criada_em?: string;
          revogada_em?: string | null;
          ultimo_uso_em?: string | null;
          usos?: number;
        };
        Relationships: [
          {
            foreignKeyName: "coleta_chaves_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "coleta_chaves_criada_por_fkey";
            columns: ["criada_por"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "coleta_chaves_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      conhecimentos: {
        Row: {
          id: string;
          org_id: string;
          titulo: string;
          descricao: string | null;
          comando: string;
          sistema_id: string | null;
          categoria_id: string | null;
          created_by: string | null;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
          tipo: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          titulo: string;
          descricao?: string | null;
          comando: string;
          sistema_id?: string | null;
          categoria_id?: string | null;
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
          tipo?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          titulo?: string;
          descricao?: string | null;
          comando?: string;
          sistema_id?: string | null;
          categoria_id?: string | null;
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
          tipo?: string;
        };
        Relationships: [
          {
            foreignKeyName: "conhecimentos_categoria_id_fkey";
            columns: ["categoria_id"];
            isOneToOne: false;
            referencedRelation: "categorias";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "conhecimentos_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "conhecimentos_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "conhecimentos_sistema_id_fkey";
            columns: ["sistema_id"];
            isOneToOne: false;
            referencedRelation: "sistemas";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "conhecimentos_updated_by_fkey";
            columns: ["updated_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      consultoria_anexos: {
        Row: {
          id: string;
          org_id: string;
          topico_id: string;
          caminho: string;
          nome_original: string;
          tipo_mime: string;
          tamanho_bytes: number;
          enviado_por: string | null;
          removido_em: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          topico_id: string;
          caminho: string;
          nome_original: string;
          tipo_mime: string;
          tamanho_bytes: number;
          enviado_por?: string | null;
          removido_em?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          topico_id?: string;
          caminho?: string;
          nome_original?: string;
          tipo_mime?: string;
          tamanho_bytes?: number;
          enviado_por?: string | null;
          removido_em?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "consultoria_anexos_enviado_por_fkey";
            columns: ["enviado_por"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "consultoria_anexos_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "consultoria_anexos_topico_id_fkey";
            columns: ["topico_id"];
            isOneToOne: false;
            referencedRelation: "consultoria_topicos";
            referencedColumns: ["id"];
          },
        ];
      };
      consultoria_comentarios: {
        Row: {
          id: string;
          org_id: string;
          topico_id: string;
          autor_id: string | null;
          conteudo: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          topico_id: string;
          autor_id?: string | null;
          conteudo: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          topico_id?: string;
          autor_id?: string | null;
          conteudo?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "consultoria_comentarios_autor_id_fkey";
            columns: ["autor_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "consultoria_comentarios_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "consultoria_comentarios_topico_id_fkey";
            columns: ["topico_id"];
            isOneToOne: false;
            referencedRelation: "consultoria_topicos";
            referencedColumns: ["id"];
          },
        ];
      };
      consultoria_projetos: {
        Row: {
          id: string;
          org_id: string;
          cliente_id: string | null;
          nome: string;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          cliente_id?: string | null;
          nome: string;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          cliente_id?: string | null;
          nome?: string;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "consultoria_projetos_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "consultoria_projetos_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      consultoria_topicos: {
        Row: {
          id: string;
          org_id: string;
          projeto_id: string;
          codigo: string | null;
          titulo: string;
          descricao: string | null;
          status: "pendente" | "em_andamento" | "concluido" | "cancelado";
          ordem: number;
          created_at: string;
          updated_at: string;
          progresso: number;
        };
        Insert: {
          id?: string;
          org_id: string;
          projeto_id: string;
          codigo?: string | null;
          titulo: string;
          descricao?: string | null;
          status?: "pendente" | "em_andamento" | "concluido" | "cancelado";
          ordem?: number;
          created_at?: string;
          updated_at?: string;
          progresso?: number;
        };
        Update: {
          id?: string;
          org_id?: string;
          projeto_id?: string;
          codigo?: string | null;
          titulo?: string;
          descricao?: string | null;
          status?: "pendente" | "em_andamento" | "concluido" | "cancelado";
          ordem?: number;
          created_at?: string;
          updated_at?: string;
          progresso?: number;
        };
        Relationships: [
          {
            foreignKeyName: "consultoria_topicos_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "consultoria_topicos_projeto_id_fkey";
            columns: ["projeto_id"];
            isOneToOne: false;
            referencedRelation: "consultoria_projetos";
            referencedColumns: ["id"];
          },
        ];
      };
      equipamento_alteracoes: {
        Row: {
          id: string;
          org_id: string;
          equipamento_id: string;
          componente: string;
          antes: string | null;
          depois: string | null;
          detectada_em: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          equipamento_id: string;
          componente: string;
          antes?: string | null;
          depois?: string | null;
          detectada_em?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          equipamento_id?: string;
          componente?: string;
          antes?: string | null;
          depois?: string | null;
          detectada_em?: string;
        };
        Relationships: [
          {
            foreignKeyName: "equipamento_alteracoes_equipamento_id_fkey";
            columns: ["equipamento_id"];
            isOneToOne: false;
            referencedRelation: "equipamentos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "equipamento_alteracoes_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      equipamento_manutencoes: {
        Row: {
          id: string;
          org_id: string;
          equipamento_id: string;
          atendimento_id: string | null;
          realizada_em: string;
          descricao: string;
          tempo_minutos: number | null;
          autor_id: string | null;
          created_at: string;
          tipo: string;
          peca_retirada: string | null;
          peca_instalada: string | null;
          custo: number | null;
        };
        Insert: {
          id?: string;
          org_id: string;
          equipamento_id: string;
          atendimento_id?: string | null;
          realizada_em?: string;
          descricao: string;
          tempo_minutos?: number | null;
          autor_id?: string | null;
          created_at?: string;
          tipo?: string;
          peca_retirada?: string | null;
          peca_instalada?: string | null;
          custo?: number | null;
        };
        Update: {
          id?: string;
          org_id?: string;
          equipamento_id?: string;
          atendimento_id?: string | null;
          realizada_em?: string;
          descricao?: string;
          tempo_minutos?: number | null;
          autor_id?: string | null;
          created_at?: string;
          tipo?: string;
          peca_retirada?: string | null;
          peca_instalada?: string | null;
          custo?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "equipamento_manutencoes_atendimento_id_fkey";
            columns: ["atendimento_id"];
            isOneToOne: false;
            referencedRelation: "atendimentos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "equipamento_manutencoes_autor_id_fkey";
            columns: ["autor_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "equipamento_manutencoes_equipamento_id_fkey";
            columns: ["equipamento_id"];
            isOneToOne: false;
            referencedRelation: "equipamentos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "equipamento_manutencoes_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      equipamentos: {
        Row: {
          id: string;
          org_id: string;
          cliente_id: string;
          filial_id: string | null;
          identificador: string | null;
          nome: string;
          tipo: string;
          patrimonio: string | null;
          setor: string | null;
          observacoes: string | null;
          fabricante: string | null;
          modelo: string | null;
          numero_serie: string | null;
          sistema_operacional: string | null;
          versao_so: string | null;
          processador: string | null;
          nucleos: number | null;
          memoria_mb: number | null;
          discos: Json;
          volumes: Json;
          rede: Json;
          usuario: string | null;
          dominio: string | null;
          origem: "agente" | "manual";
          ativo: boolean;
          ultima_coleta_em: string | null;
          coletas: number;
          created_at: string;
          updated_at: string;
          rustdesk_id: string | null;
        };
        Insert: {
          id?: string;
          org_id: string;
          cliente_id: string;
          filial_id?: string | null;
          identificador?: string | null;
          nome: string;
          tipo?: string;
          patrimonio?: string | null;
          setor?: string | null;
          observacoes?: string | null;
          fabricante?: string | null;
          modelo?: string | null;
          numero_serie?: string | null;
          sistema_operacional?: string | null;
          versao_so?: string | null;
          processador?: string | null;
          nucleos?: number | null;
          memoria_mb?: number | null;
          discos?: Json;
          volumes?: Json;
          rede?: Json;
          usuario?: string | null;
          dominio?: string | null;
          origem?: "agente" | "manual";
          ativo?: boolean;
          ultima_coleta_em?: string | null;
          coletas?: number;
          created_at?: string;
          updated_at?: string;
          rustdesk_id?: string | null;
        };
        Update: {
          id?: string;
          org_id?: string;
          cliente_id?: string;
          filial_id?: string | null;
          identificador?: string | null;
          nome?: string;
          tipo?: string;
          patrimonio?: string | null;
          setor?: string | null;
          observacoes?: string | null;
          fabricante?: string | null;
          modelo?: string | null;
          numero_serie?: string | null;
          sistema_operacional?: string | null;
          versao_so?: string | null;
          processador?: string | null;
          nucleos?: number | null;
          memoria_mb?: number | null;
          discos?: Json;
          volumes?: Json;
          rede?: Json;
          usuario?: string | null;
          dominio?: string | null;
          origem?: "agente" | "manual";
          ativo?: boolean;
          ultima_coleta_em?: string | null;
          coletas?: number;
          created_at?: string;
          updated_at?: string;
          rustdesk_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "equipamentos_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "equipamentos_filial_id_fkey";
            columns: ["filial_id"];
            isOneToOne: false;
            referencedRelation: "filiais";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "equipamentos_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      filiais: {
        Row: {
          id: string;
          org_id: string;
          cliente_id: string;
          nome: string;
          codigo: string | null;
          cep: string | null;
          logradouro: string | null;
          numero: string | null;
          complemento: string | null;
          bairro: string | null;
          cidade: string | null;
          uf: string | null;
          telefone: string | null;
          responsavel: string | null;
          matriz: boolean;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          cliente_id: string;
          nome: string;
          codigo?: string | null;
          cep?: string | null;
          logradouro?: string | null;
          numero?: string | null;
          complemento?: string | null;
          bairro?: string | null;
          cidade?: string | null;
          uf?: string | null;
          telefone?: string | null;
          responsavel?: string | null;
          matriz?: boolean;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          cliente_id?: string;
          nome?: string;
          codigo?: string | null;
          cep?: string | null;
          logradouro?: string | null;
          numero?: string | null;
          complemento?: string | null;
          bairro?: string | null;
          cidade?: string | null;
          uf?: string | null;
          telefone?: string | null;
          responsavel?: string | null;
          matriz?: boolean;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "filiais_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: true;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "filiais_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      organizacoes: {
        Row: {
          id: string;
          nome: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          nome: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          nome?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      pendencias: {
        Row: {
          id: string;
          org_id: string;
          atendimento_id: string | null;
          cliente_id: string | null;
          titulo: string;
          descricao: string | null;
          responsavel_tipo: "eu" | "cliente" | "terceiro";
          responsavel_id: string | null;
          terceiro_nome: string | null;
          prazo: string | null;
          prioridade: "baixa" | "media" | "alta" | "urgente";
          status: "aberta" | "em_andamento" | "concluida" | "cancelada";
          concluida_em: string | null;
          concluida_por: string | null;
          resultado: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          atendimento_id?: string | null;
          cliente_id?: string | null;
          titulo: string;
          descricao?: string | null;
          responsavel_tipo?: "eu" | "cliente" | "terceiro";
          responsavel_id?: string | null;
          terceiro_nome?: string | null;
          prazo?: string | null;
          prioridade?: "baixa" | "media" | "alta" | "urgente";
          status?: "aberta" | "em_andamento" | "concluida" | "cancelada";
          concluida_em?: string | null;
          concluida_por?: string | null;
          resultado?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          atendimento_id?: string | null;
          cliente_id?: string | null;
          titulo?: string;
          descricao?: string | null;
          responsavel_tipo?: "eu" | "cliente" | "terceiro";
          responsavel_id?: string | null;
          terceiro_nome?: string | null;
          prazo?: string | null;
          prioridade?: "baixa" | "media" | "alta" | "urgente";
          status?: "aberta" | "em_andamento" | "concluida" | "cancelada";
          concluida_em?: string | null;
          concluida_por?: string | null;
          resultado?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "pendencias_atendimento_id_fkey";
            columns: ["atendimento_id"];
            isOneToOne: false;
            referencedRelation: "atendimentos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pendencias_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pendencias_concluida_por_fkey";
            columns: ["concluida_por"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pendencias_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pendencias_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pendencias_responsavel_id_fkey";
            columns: ["responsavel_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          id: string;
          org_id: string;
          nome: string;
          email: string;
          telefone: string | null;
          avatar_url: string | null;
          role: "owner" | "tecnico" | "visualizador" | "solicitante" | "agenda";
          ativo: boolean;
          created_at: string;
          updated_at: string;
          cliente_id: string | null;
        };
        Insert: {
          id: string;
          org_id: string;
          nome: string;
          email: string;
          telefone?: string | null;
          avatar_url?: string | null;
          role?: "owner" | "tecnico" | "visualizador" | "solicitante" | "agenda";
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
          cliente_id?: string | null;
        };
        Update: {
          id?: string;
          org_id?: string;
          nome?: string;
          email?: string;
          telefone?: string | null;
          avatar_url?: string | null;
          role?: "owner" | "tecnico" | "visualizador" | "solicitante" | "agenda";
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
          cliente_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_cliente_id_fkey";
            columns: ["cliente_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profiles_id_fkey";
            columns: ["id"];
            isOneToOne: true;
            referencedRelation: "users";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profiles_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      sistemas: {
        Row: {
          id: string;
          org_id: string;
          nome: string;
          fabricante: string | null;
          versao_atual: string | null;
          tipo: "erp" | "fiscal" | "sistema_proprio" | "infraestrutura" | "outro";
          descricao: string | null;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          nome: string;
          fabricante?: string | null;
          versao_atual?: string | null;
          tipo?: "erp" | "fiscal" | "sistema_proprio" | "infraestrutura" | "outro";
          descricao?: string | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          nome?: string;
          fabricante?: string | null;
          versao_atual?: string | null;
          tipo?: "erp" | "fiscal" | "sistema_proprio" | "infraestrutura" | "outro";
          descricao?: string | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "sistemas_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
      solicitacoes: {
        Row: {
          id: string;
          org_id: string;
          nome: string;
          empresa: string | null;
          email: string;
          telefone: string | null;
          assunto: string;
          descricao: string;
          status: "nova" | "tratada" | "descartada";
          tratada_por: string | null;
          tratada_em: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          nome: string;
          empresa?: string | null;
          email: string;
          telefone?: string | null;
          assunto: string;
          descricao: string;
          status?: "nova" | "tratada" | "descartada";
          tratada_por?: string | null;
          tratada_em?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          nome?: string;
          empresa?: string | null;
          email?: string;
          telefone?: string | null;
          assunto?: string;
          descricao?: string;
          status?: "nova" | "tratada" | "descartada";
          tratada_por?: string | null;
          tratada_em?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "solicitacoes_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "solicitacoes_tratada_por_fkey";
            columns: ["tratada_por"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      subcategorias: {
        Row: {
          id: string;
          org_id: string;
          categoria_id: string;
          nome: string;
          ordem: number;
          sla_horas: number | null;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          org_id: string;
          categoria_id: string;
          nome: string;
          ordem?: number;
          sla_horas?: number | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          org_id?: string;
          categoria_id?: string;
          nome?: string;
          ordem?: number;
          sla_horas?: number | null;
          ativo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "subcategorias_categoria_id_fkey";
            columns: ["categoria_id"];
            isOneToOne: false;
            referencedRelation: "categorias";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "subcategorias_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organizacoes";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      atendimentos_lista: {
        Row: {
          id: string | null;
          org_id: string | null;
          numero: string | null;
          titulo: string | null;
          status: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado" | null;
          prioridade: "baixa" | "media" | "alta" | "urgente" | null;
          canal: "telefone" | "whatsapp" | "email" | "presencial" | "acesso_remoto" | "chat" | "interno" | null;
          tipo: "duvida" | "erro" | "treinamento" | "implantacao" | "melhoria" | "manutencao" | "consultoria" | null;
          tempo_gasto_minutos: number | null;
          faturavel: boolean | null;
          iniciado_em: string | null;
          finalizado_em: string | null;
          created_at: string | null;
          updated_at: string | null;
          cliente_id: string | null;
          cliente_nome: string | null;
          categoria_id: string | null;
          categoria_nome: string | null;
          categoria_cor: string | null;
          sistema_id: string | null;
          sistema_nome: string | null;
          responsavel_id: string | null;
          responsavel_nome: string | null;
          pendencias_abertas: number | null;
        };
        Relationships: [];
      };
    };
    Functions: Record<string, never>;
    Enums: {
      acao_auditoria: "INSERT" | "UPDATE" | "DELETE";
      ambiente_sistema: "producao" | "homologacao" | "teste";
      canal_atendimento: "telefone" | "whatsapp" | "email" | "presencial" | "acesso_remoto" | "chat" | "interno";
      origem_equipamento: "agente" | "manual";
      prioridade: "baixa" | "media" | "alta" | "urgente";
      responsavel_pendencia: "eu" | "cliente" | "terceiro";
      role_usuario: "owner" | "tecnico" | "visualizador" | "solicitante" | "agenda";
      status_atendimento: "aberto" | "em_andamento" | "aguardando_cliente" | "aguardando_terceiro" | "agendado" | "resolvido" | "cancelado";
      status_cliente: "ativo" | "inativo" | "prospect";
      status_evento: "agendado" | "confirmado" | "realizado" | "cancelado" | "remarcado";
      status_pendencia: "aberta" | "em_andamento" | "concluida" | "cancelada";
      status_solicitacao: "nova" | "tratada" | "descartada";
      status_topico_consultoria: "pendente" | "em_andamento" | "concluido" | "cancelado";
      tipo_atendimento: "duvida" | "erro" | "treinamento" | "implantacao" | "melhoria" | "manutencao" | "consultoria";
      tipo_contrato: "avulso" | "mensal" | "pacote_horas";
      tipo_evento: "retorno" | "visita" | "reuniao" | "tarefa" | "lembrete" | "manutencao_preventiva";
      tipo_interacao: "nota" | "ligacao" | "email" | "whatsapp" | "acesso_remoto" | "visita" | "mudanca_status" | "anexo" | "sistema";
      tipo_pessoa: "PJ" | "PF";
      tipo_sistema: "erp" | "fiscal" | "sistema_proprio" | "infraestrutura" | "outro";
    };
    CompositeTypes: Record<string, never>;
  };
};

export type Tabelas<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type Inserir<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type Atualizar<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];
