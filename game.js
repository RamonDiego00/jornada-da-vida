/*
 * Jornada da Vida — motor do jogo
 * Grupo 04 · UFABC · Projeto Dirigido (BCS0002-15)
 *
 * O conteúdo das perguntas vive em data.js. Este arquivo só cuida da mecânica:
 * estado do jogador, pontuação, simulação de patrimônio e telas.
 */

(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* ---------------- Estado ---------------- */

  let estado;

  function novoJogo() {
    estado = {
      etapa: 0,
      pontos: 0,
      patrimonio: 0,
      totalAportado: 0,
      multiplicador: 1,      // capital humano acumulado
      temReserva: false,
      historico: []
    };
  }

  /* ---------------- Formatação ---------------- */

  function moeda(v) {
    const n = Math.round(v);
    if (Math.abs(n) >= 1000000) return 'R$ ' + (n / 1000000).toFixed(1).replace('.', ',') + ' mi';
    if (Math.abs(n) >= 1000) return 'R$ ' + (n / 1000).toFixed(0) + ' mil';
    return 'R$ ' + n.toLocaleString('pt-BR');
  }

  function moedaCheia(v) {
    return 'R$ ' + Math.round(v).toLocaleString('pt-BR');
  }

  function nivel(pontos) {
    if (pontos >= 85) return 'otimo';
    if (pontos >= 50) return 'medio';
    return 'ruim';
  }

  function rotuloNivel(n) {
    return { otimo: 'Ótima escolha', medio: 'Dá para melhorar', ruim: 'Escolha custosa' }[n];
  }

  /* ---------------- Simulação de patrimônio ----------------
     Juros compostos mês a mês entre uma idade e a seguinte.
     É o que torna visível o princípio dos juros compostos: o mesmo aporte
     rende muito mais quando começa cedo, porque fica mais tempo capitalizando. */

  function evoluirPatrimonio(aporteMensal, taxaAnual, anos) {
    const meses = anos * 12;
    const rm = taxaAnual === 0 ? 0 : Math.pow(1 + taxaAnual, 1 / 12) - 1;

    for (let m = 0; m < meses; m++) {
      estado.patrimonio = estado.patrimonio * (1 + rm) + aporteMensal;
      estado.totalAportado += aporteMensal;
    }
    if (estado.patrimonio < 0) estado.patrimonio = 0;
  }

  function anosAteProximaEtapa(i) {
    if (i < ETAPAS.length - 1) return ETAPAS[i + 1].idade - ETAPAS[i].idade;
    return 5; // após os 70, projeta mais 5 anos para mostrar o efeito da última decisão
  }

  /* ---------------- Telas ---------------- */

  function mostrarTela(id) {
    document.querySelectorAll('.tela').forEach((t) => t.classList.remove('ativa'));
    $(id).classList.add('ativa');
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  /* ---------------- Etapa ---------------- */

  function renderEtapa() {
    const etapa = ETAPAS[estado.etapa];
    const orcamento = Math.round(etapa.orcamento * estado.multiplicador);

    // trilha de progresso
    $('progresso-trilha').innerHTML = ETAPAS.map((_, i) => {
      const classe = i < estado.etapa ? 'feito' : i === estado.etapa ? 'atual' : '';
      return `<div class="passo ${classe}"></div>`;
    }).join('');

    $('status-idade').textContent = etapa.idade;
    $('status-patrimonio').textContent = moeda(estado.patrimonio);
    $('status-pontos').textContent = estado.pontos;

    $('etapa-contador').textContent = `Etapa ${estado.etapa + 1} de ${ETAPAS.length}`;
    $('etapa-titulo').textContent = `${etapa.idade} anos — ${etapa.titulo}`;
    $('etapa-subtitulo').textContent = etapa.subtitulo;
    $('cenario').textContent = etapa.cenario.replace('{ORCAMENTO}', moedaCheia(orcamento));

    $('alternativas').innerHTML = etapa.alternativas
      .map(
        (alt) => `
      <button class="alternativa" data-letra="${alt.letra}">
        <span class="letra">${alt.letra}</span>
        <span class="alternativa-corpo">
          ${alt.texto}
          <span class="alternativa-tag">${alt.tag}</span>
        </span>
      </button>`
      )
      .join('');

    document.querySelectorAll('.alternativa').forEach((btn) => {
      btn.addEventListener('click', () => escolher(btn.dataset.letra, btn));
    });
  }

  function escolher(letra, botao) {
    const etapa = ETAPAS[estado.etapa];
    const alt = etapa.alternativas.find((a) => a.letra === letra);

    document.querySelectorAll('.alternativa').forEach((b) => (b.disabled = true));
    botao.classList.add('escolhida');

    // Regra da reserva de emergência (etapa dos 28 anos):
    // só vale pontuação máxima quem realmente construiu reserva antes.
    let pontos = alt.pontos;
    let texto = alt.feedback;
    let semReserva = false;

    if (etapa.exigeReserva === letra && !estado.temReserva) {
      pontos = alt.pontosSemReserva;
      texto = alt.feedbackSemReserva;
      semReserva = true;
    }

    // aplica efeitos
    estado.pontos += pontos;
    if (alt.reserva && !semReserva) estado.temReserva = true;

    const aporteReal = alt.aporte * estado.multiplicador;
    const anos = anosAteProximaEtapa(estado.etapa);
    const patrimonioAntes = estado.patrimonio;
    evoluirPatrimonio(aporteReal, alt.taxa, anos);

    const ganhoCapitalHumano = semReserva ? 0 : alt.capitalHumano;
    if (ganhoCapitalHumano) estado.multiplicador += ganhoCapitalHumano;

    estado.historico.push({
      idade: etapa.idade,
      titulo: etapa.titulo,
      escolha: `${letra}) ${alt.texto}`,
      pontos: pontos,
      feedback: texto,
      patrimonio: estado.patrimonio,
      semReserva: semReserva
    });

    mostrarFeedback(pontos, texto, alt, aporteReal, ganhoCapitalHumano, estado.patrimonio - patrimonioAntes, semReserva);
  }

  function mostrarFeedback(pontos, texto, alt, aporteReal, ganhoCH, variacao, semReserva) {
    const n = semReserva ? 'medio' : nivel(pontos);

    $('feedback-pontos').textContent = `+${pontos} pontos`;
    $('feedback-pontos').className = 'feedback-pontos nivel-' + n;
    $('feedback-selo').textContent = semReserva ? 'Sem reserva!' : rotuloNivel(n);
    $('feedback-selo').className = 'feedback-selo selo-' + n;
    $('feedback-texto').textContent = texto;

    const efeitos = [];
    if (aporteReal > 0) {
      efeitos.push(`<span class="efeito bom">Aporte ${moedaCheia(aporteReal)}/mês</span>`);
    }
    if (variacao > 0) {
      efeitos.push(`<span class="efeito bom">Patrimônio +${moeda(variacao)}</span>`);
    } else if (variacao < 0) {
      efeitos.push(`<span class="efeito ruim">Patrimônio ${moeda(variacao)}</span>`);
    }
    if (ganhoCH > 0) {
      efeitos.push(`<span class="efeito bom">Renda futura +${Math.round(ganhoCH * 100)}%</span>`);
    } else if (ganhoCH < 0) {
      efeitos.push(`<span class="efeito ruim">Renda futura ${Math.round(ganhoCH * 100)}%</span>`);
    }
    if (alt.reserva && !semReserva) {
      efeitos.push('<span class="efeito bom">Reserva de emergência ✓</span>');
    }
    $('feedback-efeitos').innerHTML = efeitos.join('');

    $('cortina').hidden = false;
  }

  function continuar() {
    $('cortina').hidden = true;
    estado.etapa++;

    if (estado.etapa >= ETAPAS.length) {
      finalizar();
    } else {
      renderEtapa();
    }
  }

  /* ---------------- Gráfico (SVG puro, sem biblioteca) ---------------- */

  function gerarGrafico() {
    const L = 320, A = 170;                    // viewBox
    const mE = 8, mD = 8, mT = 16, mB = 26;    // margens
    const larg = L - mE - mD;
    const alt = A - mT - mB;

    const pontos = estado.historico.map((h) => h.patrimonio);
    const max = Math.max(...pontos, 1);

    const coords = pontos.map((v, i) => {
      const x = mE + (i / (pontos.length - 1)) * larg;
      const y = mT + alt - (v / max) * alt;
      return [x, y];
    });

    const linha = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const area = `${mE},${mT + alt} ${linha} ${(mE + larg).toFixed(1)},${mT + alt}`;

    const bolinhas = coords
      .map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#35d6a4" stroke="#0b1220" stroke-width="1.5"/>`)
      .join('');

    const idades = estado.historico
      .map((h, i) => {
        if (i % 2 !== 0 && i !== estado.historico.length - 1) return '';
        const x = mE + (i / (pontos.length - 1)) * larg;
        return `<text x="${x.toFixed(1)}" y="${A - 8}" fill="#9fb0c9" font-size="9" text-anchor="middle">${h.idade}</text>`;
      })
      .join('');

    const grade = [0, 0.5, 1]
      .map((f) => {
        const y = mT + alt - f * alt;
        return `<line x1="${mE}" y1="${y}" x2="${mE + larg}" y2="${y}" stroke="#24354f" stroke-width="1" stroke-dasharray="3 4"/>`;
      })
      .join('');

    return `
      <svg viewBox="0 0 ${L} ${A}" role="img" aria-label="Evolução do patrimônio dos 18 aos 70 anos">
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#35d6a4" stop-opacity=".45"/>
            <stop offset="100%" stop-color="#35d6a4" stop-opacity="0"/>
          </linearGradient>
        </defs>
        ${grade}
        <polygon points="${area}" fill="url(#grad)"/>
        <polyline points="${linha}" fill="none" stroke="#35d6a4" stroke-width="2.5"
                  stroke-linejoin="round" stroke-linecap="round"/>
        ${bolinhas}
        <text x="${mE}" y="${mT - 5}" fill="#9fb0c9" font-size="9">Pico: ${moeda(max)}</text>
        ${idades}
      </svg>`;
  }

  /* ---------------- Resultado ---------------- */

  function classificar(pct) {
    if (pct >= 0.8) return { titulo: 'Futuro Sustentável 🌱', resumo: 'Você chegou aos 70 anos com <strong>autonomia financeira</strong>: reserva construída na hora certa, conhecimento convertido em renda e patrimônio trabalhando por você.' };
    if (pct >= 0.6) return { titulo: 'Caminho Sólido 💪', resumo: 'Boas decisões na maior parte da jornada. <strong>Alguns tropeços</strong> custaram anos de juros compostos — veja abaixo quais foram.' };
    if (pct >= 0.4) return { titulo: 'Equilíbrio Frágil ⚖️', resumo: 'Você chegou ao fim, mas <strong>sem folga</strong>. Faltou reserva de emergência e consistência nos aportes.' };
    return { titulo: 'Alerta Financeiro 🚨', resumo: 'A jornada foi dominada por <strong>dívidas caras e consumo financiado</strong>. A boa notícia: dá para recomeçar agora mesmo.' };
  }

  function gerarVoucher() {
    const aleatorio = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `${REGRAS.prefixoVoucher}-${aleatorio}`;
  }

  function finalizar() {
    const pct = estado.pontos / REGRAS.pontuacaoMaxima;
    const ganhou = pct >= REGRAS.percentualPremio;
    const c = classificar(pct);

    $('resultado-classificacao').textContent = c.titulo;
    $('placar-numero').textContent = estado.pontos;
    $('placar-total').textContent = `/ ${REGRAS.pontuacaoMaxima} pontos · ${Math.round(pct * 100)}%`;
    $('resultado-resumo').innerHTML = c.resumo;

    setTimeout(() => { $('barra-placar').style.width = Math.min(pct * 100, 100) + '%'; }, 120);

    // brinde
    $('voucher').hidden = !ganhou;
    $('quase-la').hidden = ganhou;
    if (ganhou) $('voucher-codigo').textContent = gerarVoucher();

    // gráfico e métricas
    $('grafico-caixa').innerHTML = gerarGrafico();

    const juros = estado.patrimonio - estado.totalAportado;
    const ganhoRenda = Math.round((estado.multiplicador - 1) * 100);
    $('metricas').innerHTML = `
      <div class="metrica">
        <span class="metrica-rotulo">Patrimônio final</span>
        <span class="metrica-valor">${moeda(estado.patrimonio)}</span>
      </div>
      <div class="metrica">
        <span class="metrica-rotulo">Você aportou</span>
        <span class="metrica-valor">${moeda(estado.totalAportado)}</span>
      </div>
      <div class="metrica">
        <span class="metrica-rotulo">${juros >= 0 ? 'Juros compostos' : 'Perdas'}</span>
        <span class="metrica-valor">${moeda(Math.abs(juros))}</span>
        <span class="metrica-nota">${
          estado.totalAportado === 0 ? 'nada foi investido'
            : juros >= 0 ? 'o dinheiro trabalhando por você'
            : 'consumo do próprio patrimônio'
        }</span>
      </div>
      <div class="metrica">
        <span class="metrica-rotulo">Capital humano</span>
        <span class="metrica-valor">${ganhoRenda >= 0 ? '+' : ''}${ganhoRenda}%</span>
        <span class="metrica-nota">${ganhoRenda > 0 ? 'ganho de renda' : ganhoRenda < 0 ? 'perda de renda' : 'sem qualificação'}</span>
      </div>`;

    // retrospectiva
    $('retrospectiva').innerHTML = estado.historico
      .map((h) => {
        const n = nivel(h.pontos);
        return `
        <div class="retro-item ${n}">
          <div class="retro-cabecalho">
            <span class="retro-idade">${h.idade} anos · ${h.titulo}</span>
            <span class="retro-pontos nivel-${n}">${h.pontos} pts</span>
          </div>
          <div class="retro-escolha">${h.escolha}</div>
          <div class="retro-feedback">${h.feedback}</div>
        </div>`;
      })
      .join('');

    salvarRecorde();
    mostrarTela('tela-resultado');
  }

  /* ---------------- Recorde local (sem servidor) ---------------- */

  function lerNumero(chave) {
    try { return parseInt(localStorage.getItem(chave) || '0', 10) || 0; }
    catch (e) { return 0; }
  }

  function salvarRecorde() {
    try {
      const recorde = lerNumero('jv-recorde');
      const tentativas = lerNumero('jv-tentativas') + 1;
      localStorage.setItem('jv-tentativas', String(tentativas));

      if (estado.pontos > recorde) {
        localStorage.setItem('jv-recorde', String(estado.pontos));
        $('recorde-final').innerHTML = `🏆 Novo recorde pessoal! <strong>${estado.pontos} pontos</strong> · tentativa ${tentativas}`;
      } else {
        $('recorde-final').innerHTML = `Seu recorde: <strong>${recorde} pontos</strong> · tentativa ${tentativas}`;
      }
    } catch (e) {
      $('recorde-final').textContent = '';
    }
  }

  function mostrarRecordeNaIntro() {
    const recorde = lerNumero('jv-recorde');
    if (recorde > 0) {
      $('recorde-intro').innerHTML = `Seu melhor resultado: <strong>${recorde} de ${REGRAS.pontuacaoMaxima} pontos</strong>`;
      $('recorde-intro').hidden = false;
    }
  }

  /* ---------------- Inicialização ---------------- */

  function iniciar() {
    novoJogo();
    renderEtapa();
    mostrarTela('tela-jogo');
  }

  $('btn-comecar').addEventListener('click', iniciar);
  $('btn-continuar').addEventListener('click', continuar);
  $('btn-jogar-de-novo').addEventListener('click', () => {
    $('barra-placar').style.width = '0';
    iniciar();
  });

  mostrarRecordeNaIntro();
  novoJogo();
})();
