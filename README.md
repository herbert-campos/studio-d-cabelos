# Studio D Cabelos — sistema de agendamento

Sistema standalone do **Studio D Cabelos** (Andressa de Cascia Miranda, São Paulo — SP):
site + agendamento online + assistente de IA (Bia) + painel da dona + lista de espera.
TanStack Start + Supabase + Gemini. Sem Lovable, sem Mercado Pago, sem preços publicados.

## O salão

- **Studio D Cabelos** — Av. dos Ourives, 273-A · Jardim São Savério · São Paulo — SP
- **Dona:** Andressa de Cascia Miranda (20 anos de experiência)
- **WhatsApp:** 5511944216515 · **Instagram:** @studiodcabelos
- **Especialidades:** Loiros · Morenas Iluminadas · Mega Hair · Micropigmentação
- **Valores: o Studio D NÃO publica preços.** Todo serviço mostra "Consultar valor";
  o valor é combinado com a Andressa na avaliação. A Bia nunca informa ou estima preços.
- **Sem sinal, sem pagamento:** o agendamento confirma direto, sem nenhuma etapa de pagamento.

## Fatos do salão (fonte única: `src/lib/salon.ts`)

Serviços, perguntas de anamnese (`STUDIO_D_QUESTIONS`), horários e textos da Bia
vivem só em `src/lib/salon.ts`; o prompt da IA é gerado a partir dele, para o site
e a assistente nunca divergirem.

## Desenvolvimento

```sh
bun install
bun run dev      # vite dev
bun run build    # vite build
bun run test     # vitest run
```

## Variáveis de ambiente (nomes — nunca commitar valores)

Copie `.env.example` para `.env` e preencha no servidor de deploy:

- `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` — Supabase (cliente)
- `SUPABASE_URL` / `SUPABASE_PUBLISHABLE_KEY` / `SUPABASE_SERVICE_ROLE_KEY` — Supabase (servidor)
- `GEMINI_API_KEY_STUDIOD` — chave Gemini dedicada ao Studio D (Bia, consultoria e simulação).
  Sem ela a IA responde "IA não configurada". Não há fallback para nenhuma outra chave.

## Banco de dados (Supabase — projeto NOVO)

1. Crie um projeto Supabase novo para o Studio D (não reutilizar o de outro salão).
2. Aplique as migrações em `supabase/migrations/`, nesta ordem:
   - `20261119000000_studio_d_baseline.sql` — tabelas (`bookings`, `agenda_blocks`,
     `waitlist`, `salon_settings`, `cta_clicks`, `user_roles`), enum `app_role`,
     funções `busy_slots` e `has_role`, RLS e o bucket privado `hair-photos`.
   - `20261120180000_waitlist.sql` — lista de espera.
   - `20261120190000_salon_settings.sql` — configurações do salão.
   - `drizzle/migrations/0000_tighten_public_submissions.sql` — reforço das
     políticas de envio público (agendamento e upload de foto).
3. Atualize `supabase/config.toml` com o `project_id` do projeto novo.

## Acesso da dona (depois do deploy — passo separado)

1. Crie o usuário da Andressa em **Authentication → Users** no dashboard do Supabase.
2. Conceda o papel admin a esse usuário (SQL no dashboard):
   `insert into public.user_roles (user_id, role) values ('<uuid-do-usuario>', 'admin');`
3. A dona entra em `/auth` com e-mail e senha. Não há usuário ou senha embutidos no código.

## Placeholders — confirmar com a Andressa

- **Horário de funcionamento:** ter–sáb 9h–19h (suposição; ver `HOURS_NOTE` em `src/lib/salon.ts`).
- **Durações:** loiros 180, morenas 180, progressiva 150, mega-hair 180, botox 90,
  corte 60, sobrancelhas 90, micro labial 90, penteado e make 120 min
  (ver `SERVICE_DURATIONS` em `src/lib/salon.ts`).
- **Fotos a trocar quando houver foto real:** Micro Labial e Penteado e Make
  reutilizam fotos de outros serviços (ver `SERVICES` em `src/lib/salon.ts`).
