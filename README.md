# Quiz Dev Community

Aplicação de quiz e ranking feita com React, TypeScript e Vite. Em desenvolvimento local, o projeto pode usar a API Node em `api/`. Para um ranking compartilhado entre visitantes e publicação no GitHub Pages, configure o Supabase.

## Requisitos

- Node.js 22+
- npm

## Ranking compartilhado com Supabase

1. Crie um projeto no [Supabase](https://supabase.com/).
2. No SQL Editor do projeto, execute o conteúdo de [`supabase/schema.sql`](./supabase/schema.sql). Isso cria a tabela, as regras de leitura/envio e habilita os eventos Realtime.
3. Em **Project Settings → API**, copie a Project URL e a chave pública `anon`/publishable. Não use a `service_role` ou outra chave secreta no frontend.
4. Crie `.env.local` a partir de `.env.example` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`. O arquivo local não deve ser commitado.
5. Para publicar pelo GitHub Actions, adicione essas mesmas variáveis em **Settings → Secrets and variables → Actions → Variables** do repositório. Ative GitHub Pages em **Settings → Pages**, escolhendo **GitHub Actions** como fonte. O workflow em `.github/workflows/deploy-pages.yml` publica o site ao enviar alterações para `main`.

O cliente usa Supabase Realtime para atualizar a tabela de ranking assim que um quiz for enviado. O nome, a área, os acertos e o tempo ficam no banco do projeto, então todos os visitantes consultam os mesmos dados. As rotas usam hash para funcionarem ao atualizar páginas no GitHub Pages.

As permissões permitem que visitantes anônimos leiam e enviem resultados. As restrições do banco verificam área, número de perguntas, faixa de acertos e formato do tempo, mas não impedem alguém de forjar uma pontuação usando chamadas diretas à API. Para um ranking competitivo, a pontuação deve ser calculada e validada por um backend confiável, não pelo navegador.

## Executar localmente

Instale dependências com `npm install`. Para usar o Supabase localmente, preencha `.env.local` e execute `npm run dev`. Sem as variáveis do Supabase, o frontend usa a API local:

```bash
npm run dev:api
npm run dev
```

Inicie os comandos em terminais separados e abra o endereço mostrado pelo Vite, normalmente <http://localhost:5173>. Complete um quiz e selecione a área correspondente na página inicial para conferir o resultado. Sem Supabase, o ranking local consulta a API periodicamente; com Supabase, recebe atualizações Realtime.

No PowerShell do Windows, se a política de execução bloquear `npm`, use `npm.cmd` (por exemplo, `npm.cmd run dev`).

## Compartilhar o ranking em celulares na mesma Wi-Fi

Sem Supabase, o ranking pode ser compartilhado durante um evento na rede local:

1. Deixe `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` sem configurar no `.env.local`.
2. Em um terminal, execute `npm run dev:api`.
3. Em outro terminal, execute `npm run dev:network`.
4. No celular conectado à mesma Wi-Fi do computador, abra o endereço **Network** que o Vite mostrar (por exemplo, `http://192.168.1.20:5173`).

Mantenha os dois terminais e o computador ligados durante o evento e permita o acesso pela rede privada se o Windows Firewall perguntar. Os resultados ficam em `api/data/results.json`; outros dispositivos atualizam o ranking em até cerca de 5 segundos. O endereço do GitHub Pages não serve para esse modo. Para participantes em outras redes ou usando dados móveis, é necessário hospedar a API e o armazenamento na internet.

## Verificações

```bash
npm run test:api
npm run lint
npm run build
```
