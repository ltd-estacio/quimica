# Química para Todos

Site e painel de estudo de química do LTD Estácio, em Florianópolis. No ar em https://quimica.ltdestacio.com.br

- **Site:** 15 aulas, 12 experimentos com roteiro, tabela periódica com ficha dos 118 elementos, calculadoras, simulações, segurança e perguntas.
- **Painel (`/painel`):** 28 telas, com nove calculadoras que mostram os passos, sete simulações, exercícios sorteados, simulado, cartões, caderno e relatório.
- Sem cadastro, sem banco de dados e sem inteligência artificial. O estudo fica no `localStorage` do navegador.

## Rodar

```bash
npm install
npm run dev        # http://localhost:9007
npm run testes     # motor de cálculo
npm run typecheck
npm run build && npm start
PW=/pasta/com/playwright-core/x node testes/telas.mjs   # todas as rotas, no computador e no celular
PW=/pasta/com/playwright-core/x node testes/uso.mjs     # uso real: responder, titular, guardar, exportar
```

## Onde fica cada coisa

| Pasta | O que tem |
|---|---|
| `lib/motor` | fórmulas, balanceamento em frações exatas, pH por balanço de cargas, gases, pilhas |
| `lib/elementos.json` | dados do PubChem, gerados por `scripts/elementos.py` |
| `lib/c` | aulas, experimentos e textos do site |
| `lib/exercicios.ts` | moldes das questões; a resposta sai do mesmo motor |
| `lib/legal.ts` | nove documentos legais |
| `components/telas` | telas do painel; `lib/telas.ts` é o índice delas |
| `components/site` | peças do site e as ilustrações |
| `scripts/marca.py` | gera o símbolo, o ícone e `components/marca.tsx` |
| `components/abertura.tsx` | gerado por `ferramentas/abertura-animada`; não editar à mão |

Fotos com autor e licença em `lib/fotos.json` e na página `/projeto`. Autores do projeto em `AUTORES.md`.
