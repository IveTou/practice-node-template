# Comandos de inicialização

Referência rápida para montar (ou recriar) este template do zero.

## 1. Node.js com TypeScript nativo

A partir do Node **24**, o runtime aceita arquivos `.ts` sem transpiler (`tsc`, `tsx`, etc.).

```bash
nvm use 24
node -v   # confirme que está na 24+
```

## 2. Criar o projeto npm

Na pasta do projeto:

```bash
npm init -y
```

Isso gera o `package.json` com valores padrão.

## 3. Tipagens do Node

Para o editor e o TypeScript reconhecerem APIs do Node (`console`, `process`, etc.):

```bash
npm install --save-dev @types/node
```

## 4. Script de desenvolvimento

No `package.json`, adicione (ou ajuste) o script `dev`:

```json
"dev": "node --inspect --watch src/index.ts"
```

| Flag | Função |
|------|--------|
| `--inspect` | Abre o debugger (Chrome DevTools / VS Code) |
| `--watch` | Reinicia o processo ao salvar arquivos |

Rodar:

```bash
npm run dev
```

## 5. Estrutura mínima

```
src/
  index.ts    # ponto de entrada
package.json
```

Coloque o código de estudo em `src/index.ts` (ou em outros arquivos dentro de `src/`).
