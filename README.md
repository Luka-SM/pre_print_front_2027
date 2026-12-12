# Quiz Dev Community

Aplicação de quiz e ranking feita com React, TypeScript e Vite. O projeto inclui uma API local em Node.js para salvar e consultar os resultados; os dados ficam em `api/data/results.json`.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Executar localmente

Instale as dependências uma vez:

```bash
npm install
```

Inicie a API em um terminal:

```bash
npm run dev:api
```

Inicie o frontend em outro terminal:

```bash
npm run dev
```

Abra o endereço mostrado pelo Vite, normalmente <http://localhost:5173>. Escolha uma área, informe seu nome e complete o quiz. Ao chegar à tela de resultado, o frontend envia o resultado à API. Use **Ver placar** para voltar à página inicial e ver o resultado no ranking daquela área.

No PowerShell do Windows, se a política de execução bloquear `npm`, use `npm.cmd` no lugar, por exemplo `npm.cmd run dev:api`.

## API

- `GET /health`: confirma que a API está ativa.
- `GET /results`: lista os resultados salvos.
- `POST /results`: salva um resultado com `name`, `area`, `questions`, `correctAnswers` e `time` (`mm:ss`).

Durante o desenvolvimento, o Vite encaminha `/api/*` para `http://127.0.0.1:3001/*`. Para usar outro endereço de API no frontend, defina `VITE_API_BASE_URL` antes de iniciar/buildar o Vite. Para redirecionar o proxy local, defina `API_PROXY_TARGET`. A API aceita `PORT` para trocar a porta e `RESULTS_FILE` para escolher o arquivo JSON de persistência.

Os resultados são armazenados localmente em JSON, adequados para desenvolvimento e demonstração; para produção, use um banco de dados e armazenamento compatíveis com o ambiente de hospedagem.

## Verificações

```bash
npm run test:api
npm run lint
npm run build
```
