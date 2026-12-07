# 💇‍♀️ Salão da Natália — MVP de Gestão

Sistema web responsivo (PWA) desenvolvido como MVP para a disciplina de **Projeto de Software** do curso de **Análise e Desenvolvimento de Sistemas (ADS)**.

O projeto resolve um problema real de uma microempreendedora do setor de estética e beleza, substituindo o controle manual em caderno e WhatsApp por uma gestão digital simples e centralizada.

---

## 📌 Sumário

- [Sobre o Projeto](#-sobre-o-projeto)
- [Problema Real](#-problema-real)
- [Funcionalidades (Requisitos)](#-funcionalidades-requisitos)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura e Escopo](#-arquitetura-e-escopo)
- [Como Rodar o Projeto](#-como-rodar-o-projeto)
- [Banco de Dados (Supabase)](#-banco-de-dados-supabase)
- [ODS e Impacto Social](#-ods-e-impacto-social)
- [Autor](#-autor)

---

## 📖 Sobre o Projeto

O **Salão da Natália** é um aplicativo web leve, projetado para uso rápido no celular (com uma mão só), entre um atendimento e outro. Ele foi criado a partir de uma **observação contextual e entrevista semiestruturada** realizada no próprio ambiente da parceira, uma microempreendedora que opera um salão de beleza nos fundos de sua residência.

A solução elimina a sobrecarga administrativa, os choques de horário e a perda de visibilidade sobre o faturamento diário.

---

## 🎯 Problema Real

A parceira gerenciava toda a operação manualmente:

- Agendamentos anotados em **caderno físico** e mensagens soltas no **WhatsApp**.
- **Choques de horário** por anotações não atualizadas a tempo.
- **Faltas sem aviso** gerando ociosidade e perda de receita.
- Controle financeiro disperso, exigindo **soma manual** ao fim do dia.

---

## ⚙️ Funcionalidades (Requisitos)

| Código    | Requisito                                                                              | Status |
| :-------- | :------------------------------------------------------------------------------------- | :----: |
| **RF01**  | Agenda diária com navegação por data e identificação de horários livres/ocupados.      |   ✅   |
| **RF02**  | Cadastro rápido de cliente, serviço, valor e horário (meta: < 30s).                    |   ✅   |
| **RF03**  | Controle de status do agendamento (Pendente, Confirmado, Concluído, Falta, Cancelado). |   ✅   |
| **RF04**  | Resumo financeiro básico (total faturado no dia e na semana, apenas concluídos).       |   ✅   |
| **RNF01** | Usabilidade mobile: botões grandes, interface limpa, uso com uma mão e suporte a PWA.  |   ✅   |

### Fora do Escopo (Limites do MVP)

Para manter a simplicidade e viabilidade para um desenvolvedor solo, **não** fazem parte deste MVP:

- Agendamento online autônomo pelas clientes ou integração automática com API do WhatsApp.
- Controle avançado de estoque, compras de insumos ou emissão fiscal.
- Módulo multiusuário, comissões de equipe ou pagamentos online integrados.

---

## 🛠 Tecnologias Utilizadas

- **Frontend:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Backend / Banco de Dados:** [Supabase](https://supabase.com/) (PostgreSQL)
- **PWA:** [Vite PWA Plugin](https://vite-pwa-org.netlify.app/)
- **Deploy:** Vercel

---

## 🏗 Arquitetura e Escopo

A arquitetura adotada é uma **Aplicação Web Responsiva com suporte a PWA (Progressive Web App)**.

Essa escolha elimina a necessidade de instalação via lojas de aplicativos, economiza memória interna do smartphone da usuária e permite adicionar um atalho na tela inicial com aparência de app nativo.

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos

- Node.js instalado (versão 18+)
- Conta no [Supabase](https://supabase.com/)

### Passo a passo

1. Clone o repositório:

```bash
git clone https://github.com/lrb7dev/salao-natalia.git
cd salao-natalia
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:
   Crie um arquivo .env na raiz do projeto com as seguintes chaves (obtidas no painel do Supabase em Settings > API):

```bash
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima-aqui
```

4.Execute o projeto em modo de desenvolvimento:

```bash
npm run dev
```

5. Para gerar a build de produção (PWA):

```bash
npm run build
```

🗄 Banco de Dados (Supabase)
O banco possui duas tabelas principais:

clientes: (Opcional) Histórico de clientes.

agendamentos: Tabela principal com os dados do atendimento (cliente_nome, servico, valor, data_hora, status).

Para configurar o banco, basta rodar o script SQL disponível no painel do Supabase (SQL Editor):

```sql
create table public.agendamentos (
  id uuid primary key default gen_random_uuid(),
  cliente_nome text not null,
  cliente_telefone text,
  servico text not null,
  valor numeric(10,2) not null default 0,
  data_hora timestamptz not null,
  status text not null default 'pendente'
    check (status in ('pendente','confirmado','concluido','falta','cancelado')),
  criado_em timestamptz not null default now()
);

-- Habilitar RLS e permitir acesso (MVP sem login)
alter table public.agendamentos enable row level security;
create policy "acesso_total_agendamentos" on public.agendamentos
  for all using (true) with check (true);

```

Nota: O MVP não possui autenticação de usuário (conforme escopo). Em produção real, recomenda-se ativar o Supabase Auth.

.

🌍 ODS e Impacto Social

Este projeto está diretamente alinhado ao ODS 8 da ONU — Trabalho Decente e Crescimento Econômico, com conexão à Meta 8.3 (apoio a micro e pequenas empresas e empreendedorismo).

Justificativa de Impacto:
Ao substituir o controle manual por uma gestão digital simples e de baixo custo, o sistema:

Reduz choques de horário e faltas, protegendo a receita diária da empreendedora.

Oferece visibilidade real sobre o faturamento, permitindo decisões mais seguras.

Democratiza o acesso à gestão tecnológica para microempreendedores de bairro.

Fortalece o empreendedorismo feminino local e promove um trabalho mais digno e organizado.

---

👨‍💻 Autor
Luan Rabelo Batista

RGM: 45373752

Curso: Análise e Desenvolvimento de Sistemas

Disciplina: Projeto de Software

---
