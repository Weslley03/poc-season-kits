# season kit POC

repositório de protótipo para um futuro jogo de futebol no estilo manager / simulação.
este projeto foca em um sistema específico de gameplay:

## sistema de renovação de uniformes por temporada

ao final de cada temporada, os clubes recebem novos uniformes gerados com base em:

- identidade do clube
- cidade / estado / país
- cores oficiais
- continuidade histórica
- regras visuais
- direção criativa assistida por ia

a proposta é simular como clubes reais renovam seus uniformes ao longo dos anos, mantendo identidade visual e tradição.

---

# objetivo deste Repositório

este monorepo é uma prova de conceito isolada para validar:

- conceitos de uniformes gerados por IA
- renderização procedural via Canvas
- geração de assets PNG
- lógica de uniforme casa / fora
- fluxo de progressão entre temporadas
- comunicação Frontend ↔ backend

---

# Stack Tecnológica

## Frontend

- typeScript
- HTML5 Canvas
- vite

## Backend

- node.js
- express
- openRouter api
- pipeline de geração via json

## Shared Layer

- configurações de clubes
- templates de prompt
- tipagens compartilhadas
- regras de temporada

---

# estrutura do monorepo

```text
apps/
  frontend/     # interface e renderização
  backend/      # api + geração via ia

assets/
  kits/         # uniformes gerados

---

# Fluxo Principal

usuário clica em "build new kit"
        ↓
frontend envia dados do clube
        ↓
backend monta prompt para ia
        ↓
openRouter devolve json estruturado
        ↓
frontend renderiza no Canvas
        ↓
png salvo em assets/kits/
