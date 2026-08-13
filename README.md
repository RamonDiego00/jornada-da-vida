# Jornada da Vida 💰

Mini-game de educação financeira acessado por QR Code durante a palestra extensionista.

**Projeto Extensionista · Grupo 04 · UFABC**
Trilha de Inteligência Financeira e Investimentos: Da Reorganização de Dívidas ao Futuro Sustentável
Projeto Dirigido (BCS0002-15) — Prof. Dr. Fernando A. Oliveira · 2026/2º Quadrimestre

- Ramon Diego Dos Santos Ferreira (RA: 11202231324)
- Ingredy Silva Costa (RA: 11202521429)
- Nicolas Silva Martin (RA: 11202021166)

## Como funciona

O jogador atravessa **9 marcos etários** (18, 21, 25, 28, 34, 42, 55, 65 e 70 anos). Em cada
um, escolhe uma alternativa entre 5 (A–E) e vê imediatamente o impacto da decisão.

Três coisas evoluem junto com o jogador:

| Mecânica | O que representa |
|---|---|
| **Pontuação** (0–900) | Qualidade pedagógica das decisões |
| **Capital humano** | Estudo e qualificação aumentam a renda das etapas seguintes |
| **Patrimônio** | Juros compostos aplicados mês a mês entre as idades |

**Regra da reserva de emergência:** na etapa dos 28 anos surge um imprevisto de R$ 3.000.
Quem escolhe "usar a reserva" mas **não construiu reserva** nas etapas anteriores não recebe
pontuação máxima — recebe a explicação do porquê. É a lição central do Bloco 2 da palestra.

**Premiação:** 80% ou mais dos pontos (≥ 720) gera um **Voucher Digital de Resgate** na tela
para retirar a Capa Protetora de Cartão com Trava Comportamental. Quem não atingir vê a
retrospectiva das escolhas custosas e pode jogar de novo, sem limite de tentativas.

## Estrutura

```
index.html    telas: abertura → 9 etapas → resultado
styles.css    mobile-first, alto contraste
data.js       ← AS 9 ETAPAS. É AQUI QUE SE REFINA O JOGO.
game.js       motor: estado, pontuação, simulação, gráfico SVG
```

Site estático puro: sem build, sem dependências, sem backend. Nenhum recurso externo é
carregado — funciona mesmo em rede de evento congestionada.

## Refinar as perguntas

Tudo que é conteúdo está em `data.js`. Cada alternativa tem:

```js
{
  letra: 'A',
  texto: 'o que aparece no botão',
  tag: 'rótulo curto',
  pontos: 100,          // 0–100, peso pedagógico
  aporte: 300,          // R$/mês investidos
  taxa: 0.09,           // rendimento real anual (0.09 = 9% a.a.)
  capitalHumano: 0.2,   // +20% de renda nas etapas seguintes
  reserva: true,        // constrói reserva de emergência?
  feedback: 'explicação exibida na retrospectiva final'
}
```

Editar um texto e republicar leva segundos.

## Rodar local

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Publicar

```bash
npx vercel --prod --yes --token=$VERCEL_TOKEN
```
