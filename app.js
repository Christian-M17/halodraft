// Banco de dados com as suas equipes personalizadas e atualizadas
const TIMES_COMPETITIVOS = [
  { 
    nome: "Bad Team(2024-2025)", 
    jogadores: [
      { nome: "Operative", overall: 99, roles: ["Star Player", "IGL"] }, 
      { nome: "Its Lbueno", overall: 95, roles: ["Pontuador", "Star Player"] }, 
      { nome: "Iasek", overall: 88, roles: ["IGL", "Pontuador"] }, 
      { nome: "MasterM1713", overall: 89, roles: ["Coringa"] }
    ] 
  },
  { 
    nome: "Original Names(2023)", 
    jogadores: [
      { nome: "Rael", overall: 85, roles: ["IGL"] }, 
      { nome: "ImScharf", overall: 95, roles: ["Pontuador", "Star Player"] }, 
      { nome: "Brunoedu10", overall: 84, roles: ["Pontuador"] }, 
      { nome: "PedroHege", overall: 91, roles: ["Coringa"] }
    ] 
  },
  { 
    nome: "Bad Team(2026)", 
    jogadores: [
      { nome: "Operative", overall: 95, roles: ["Star Player", "IGL"] }, 
      { nome: "FelpolaoFelps", overall: 75, roles: ["Pontuador"] }, 
      { nome: "Iasek", overall: 84, roles: ["IGL", "Pontuador"] }, 
      { nome: "MasterM1713", overall: 87, roles: ["Coringa"] }
    ] 
  },
  { 
    nome: "Limão Puto(2024)", 
    jogadores: [
      { nome: "Her7z", overall: 90, roles: ["Coringa"] }, 
      { nome: "ImScharf", overall: 89, roles: ["Pontuador", "Star Player"] }, 
      { nome: "Dud3", overall: 84, roles: ["IGL", "Pontuador"] }, 
      { nome: "MasterM1713", overall: 92, roles: ["Star Player", "Pontuador"] }
    ] 
  },
  { 
    nome: "HsK(2021)", 
    jogadores: [
      { nome: "Grilo", overall: 97, roles: ["Star Player"] }, 
      { nome: "Breicks", overall: 90, roles: ["Pontuador", "Star Player"] }, 
      { nome: "Dud3", overall: 92, roles: ["IGL", "Pontuador"] }, 
      { nome: "King", overall: 90, roles: ["Coringa"] }
    ] 
  },
  { 
    nome: "GCM(2017)", 
    jogadores: [
      { nome: "Grilo", overall: 93, roles: ["Star Player"] }, 
      { nome: "Shinigami", overall: 87, roles: ["Pontuador", "Star Player"] }, 
      { nome: "Dud3", overall: 88, roles: ["IGL", "Pontuador"] }, 
      { nome: "Kaifer", overall: 86, roles: ["Coringa"] }
    ] 
  },
  { 
    nome: "HsK(2022)", 
    jogadores: [
      { nome: "Grilo", overall: 99, roles: ["Star Player"] }, 
      { nome: "Breicks", overall: 92, roles: ["Pontuador", "Star Player"] }, 
      { nome: "Twisty", overall: 95, roles: ["IGL", "Star Player"] }, 
      { nome: "King", overall: 88, roles: ["Coringa"] }
    ] 
  },
  { 
    nome: "Avalanche(2018)", 
    jogadores: [
      { nome: "Grilo", overall: 94, roles: ["Star Player"] }, 
      { nome: "Breicks", overall: 91, roles: ["Pontuador", "Star Player"] }, 
      { nome: "Twisty", overall: 96, roles: ["IGL", "Star Player"] }, 
      { nome: "Sanart", overall: 88, roles: ["Coringa"] }
    ] 
  },
  { 
    nome: "Callidus(2016)", 
    jogadores: [
      { nome: "Naruto", overall: 87, roles: ["Pontuador"] }, 
      { nome: "Breicks", overall: 94, roles: ["Pontuador", "Star Player"] }, 
      { nome: "Twisty", overall: 98, roles: ["IGL", "Star Player"] }, 
      { nome: "Bravo", overall: 88, roles: ["Coringa"] }
    ] 
  },
  { 
    nome: "GG Team(2016)", 
    jogadores: [
      { nome: "Kito", overall: 86, roles: ["Pontuador"] }, 
      { nome: "Federaa", overall: 87, roles: ["Pontuador", "Star Player"] }, 
      { nome: "Insane Fps", overall: 93, roles: ["IGL", "Star Player"] }, 
      { nome: "Exorcista", overall: 90, roles: ["Coringa"] }
    ] 
  },
  { 
    nome: "Black Lotus(2016)", 
    jogadores: [
      { nome: "Esmagador", overall: 76, roles: ["Star Player"] }, 
      { nome: "Fernandes", overall: 77, roles: ["IGL", "Star Player"] }, 
      { nome: "Dark Camus", overall: 80, roles: ["Pontuador", "Star Player"] }, 
      { nome: "Alexbox", overall: 75, roles: ["Coringa"] }
    ] 
  },
  { 
    nome: "Team Lixo(2023)", 
    jogadores: [
      { nome: "PedroHege", overall: 85, roles: ["Coringa"] }, 
      { nome: "Dud3", overall: 87, roles: ["IGL", "Star Player"] }, 
      { nome: "Grilo", overall: 94, roles: ["Star Player"] }, 
      { nome: "Her7z", overall: 88, roles: ["IGL", "Star Player"] }
    ] 
  }
];

// Mapeamento das exigências de cada Slot do tabuleiro
const REQUISITOS_SLOTS = {
    1: "IGL",
    2: "Pontuador",
    3: "Star Player",
    4: "Coringa"
};

const FASES = ["Oitavas de Final", "Quartas de Final", "Semifinal", "Grande Final"];
const MAPAS_HALO = ["Slayer", "Strongholds", "Oddball", "Slayer", "CTF"];

// Estados Globais do Draft
let jogadorSelecionadoNoMomento = null;
let slotsOcupados = {};
let timeSorteadoRodada = null;
let timesSorteadosNoDraft = []; 
let rerollsRestantes = 1;

// Estados Globais da Arena
let faseAtualIndex = 0;
let meuOverallMedio = 0;
let adversarioAtual = null;
let vitoriasMinhas = 0;
let vitoriasAdversario = 0;
let mapaAtualIndex = 0;

// =========================================================================
// --- FUNÇÕES DA PÁGINA DRAFT (DRAFT.HTML) ---
// =========================================================================

function iniciarDraft() {
    localStorage.clear();
    timesSorteadosNoDraft = [];
    rerollsRestantes = 1;
    proximoGiroDraft();
}

function proximoGiroDraft() {
    const totalPreenchido = Object.keys(slotsOcupados).length;
    
    if (totalPreenchido === 4) {
        const listaFinal = Object.values(slotsOcupados);
        localStorage.setItem("meuTimeDraft", JSON.stringify(listaFinal));
        window.location.href = "partidas.html";
        return;
    }

    if (timesSorteadosNoDraft.length === TIMES_COMPETITIVOS.length) {
        timesSorteadosNoDraft = [];
    }

    let indiceAleatorio;
    let timeCandidato;
    do {
        indiceAleatorio = Math.floor(Math.random() * TIMES_COMPETITIVOS.length);
        timeCandidato = TIMES_COMPETITIVOS[indiceAleatorio];
    } while (timesSorteadosNoDraft.includes(timeCandidato.nome));

    timeSorteadoRodada = timeCandidato;
    timesSorteadosNoDraft.push(timeSorteadoRodada.nome);

    renderizelPainelDraft();
}

function renderizelPainelDraft() {
    document.getElementById("info-time-sorteado").innerHTML = `Time Sorteado: <strong>${timeSorteadoRodada.nome}</strong>`;
    
    const container = document.getElementById("container-opcoes");
    container.innerHTML = "";
    jogadorSelecionadoNoMomento = null;
    
    mostrarMensagemPainel("Selecione um jogador abaixo e depois clique no quadrado correspondente à sua função", "#9ca3af");

    timeSorteadoRodada.jogadores.forEach((jog, i) => {
        const card = document.createElement("div");
        card.className = "card-jogador";
        card.id = `card-${i}`;
        card.innerHTML = `
            <div class="card-info">
                <strong>${jog.nome}</strong>
                <span class="card-roles">${jog.roles.join(" / ")}</span>
            </div> 
            <span class="ovr-badge">${jog.overall}</span>
        `;
        card.onclick = () => selecionarCard(jog, `card-${i}`);
        container.appendChild(card);
    });

    const btnReroll = document.getElementById("btn-reroll");
    if (btnReroll) {
        if (rerollsRestantes <= 0) {
            btnReroll.innerText = "Refazer Sorteio (0 restantes)";
            btnReroll.disabled = true;
        } else {
            btnReroll.innerText = "Refazer Sorteio (1 restante) 🔄";
            btnReroll.disabled = false;
        }
    }
}

function executarReroll() {
    if (rerollsRestantes <= 0) return;

    if (timesSorteadosNoDraft.length === TIMES_COMPETITIVOS.length) {
        timesSorteadosNoDraft = [];
    }

    let indiceAleatorio;
    let timeCandidato;
    do {
        indiceAleatorio = Math.floor(Math.random() * TIMES_COMPETITIVOS.length);
        timeCandidato = TIMES_COMPETITIVOS[indiceAleatorio];
    } while (timesSorteadosNoDraft.includes(timeCandidato.nome));

    timeSorteadoRodada = timeCandidato;
    timesSorteadosNoDraft.push(timeSorteadoRodada.nome);

    rerollsRestantes--;
    renderizelPainelDraft();
    mostrarMensagemPainel("Sorteio refeito com sucesso! Escolha o seu jogador.", "#eab308");
}

function selecionarCard(jogador, cardId) {
    document.querySelectorAll(".card-jogador").forEach(c => c.classList.remove("selecionado"));
    
    jogadorSelecionadoNoMomento = { ...jogador };
    document.getElementById(cardId).classList.add("selecionado");
    
    mostrarMensagemPainel(`Onde quer colocar o ${jogador.nome}? (Funções: ${jogador.roles.join(", ")})`, "#38bdf8");
}

function clicarNoSlot(numeroSlot) {
    if (!jogadorSelecionadoNoMomento) return;
    if (slotsOcupados[numeroSlot]) return; 

    const jaExisteNomeOcupado = Object.values(slotsOcupados).some(
        jog => jog.nome.toLowerCase() === jogadorSelecionadoNoMomento.nome.toLowerCase()
    );

    if (jaExisteNomeOcupado) {
        mostrarMensagemPainel(`❌ O jogador [${jogadorSelecionadoNoMomento.nome}] já foi escalado no seu quarteto! Escolha outro.`, "#f43f5e");
        return;
    }

    const papelExigidoNoSlot = REQUISITOS_SLOTS[numeroSlot];
    
    const temRoleNecessaria = jogadorSelecionadoNoMomento.roles.includes(papelExigidoNoSlot);
    const ehSlotCoringa = papelExigidoNoSlot === "Coringa";
    const ehJogadorCoringa = jogadorSelecionadoNoMomento.roles.includes("Coringa");

    if (!temRoleNecessaria && !ehSlotCoringa && !ehJogadorCoringa) {
        mostrarMensagemPainel(`❌ Slot Inválido! O slot exige um [${papelExigidoNoSlot}]. O ${jogadorSelecionadoNoMomento.nome} não cumpre esse papel.`, "#f43f5e");
        return;
    }

    slotsOcupados[numeroSlot] = { ...jogadorSelecionadoNoMomento, timeOrigem: timeSorteadoRodada.nome };
    
    const divSlot = document.getElementById(`slot-${numeroSlot}`);
    divSlot.classList.add("preenchido");
    divSlot.innerHTML = `
        <span class="role-exigida" style="color: #a7f3d0">${papelExigidoNoSlot}</span>
        <strong>${jogadorSelecionadoNoMomento.nome}</strong>
        <span style="font-size:0.8rem">OVR: ${jogadorSelecionadoNoMomento.overall}</span>
    `;

    proximoGiroDraft();
}

// CORRIGIDO: Removida a validação fantasma antiga que causava erro no console e quebrava o script
function mostrarMensagemPainel(texto, corTexto) {
    const elementoAcao = document.getElementById("instrucao-acao");
    if (elementoAcao) {
        elementoAcao.innerText = texto;
        elementoAcao.style.color = corTexto;
    }
}

// =========================================================================
// --- FUNÇÕES DA ARENA (PARTIDAS.HTML) ---
// =========================================================================

function carregarArena() {
    const dados = localStorage.getItem("meuTimeDraft");
    if (!dados) { 
        window.location.href = "index.html"; 
        return; 
    }
    
    const meuTime = JSON.parse(dados);
    meuOverallMedio = Math.round(meuTime.reduce((acc, j) => acc + j.overall, 0) / 4);

    prepararNovaSerie();
}

function prepararNovaSerie() {
    vitoriasMinhas = 0;
    vitoriasAdversario = 0;
    mapaAtualIndex = 0;

    document.getElementById("nome-fase").innerText = FASES[faseAtualIndex];
    document.getElementById("placar-meu").innerText = "0";
    document.getElementById("placar-adv").innerText = "0";

    const indiceAdv = Math.floor(Math.random() * TIMES_COMPETITIVOS.length);
    adversarioAtual = TIMES_COMPETITIVOS[indiceAdv];

    document.getElementById("nome-adversario").innerText = adversarioAtual.nome;
    
    const consoleLogs = document.getElementById("console-logs");
    consoleLogs.innerHTML = `<div class="log-linha">[SÉRIE MD5] Pronto para começar contra ${adversarioAtual.nome}!</div>`;
    
    const btn = document.getElementById("btn-acao-arena");
    btn.innerText = "Começar Partida 💥";
    btn.onclick = gerenciarBotaoArena; 
    btn.disabled = false;
}

function gerenciarBotaoArena() {
    const btn = document.getElementById("btn-acao-arena");
    btn.disabled = true;
    simularProximoMapa();
}

function simularProximoMapa() {
    if (vitoriasMinhas === 3 || vitoriasAdversario === 3) {
        checarResultadoSerie();
        return;
    }

    const consoleLogs = document.getElementById("console-logs");
    const nomeMapa = MAPAS_HALO[mapaAtualIndex];
    const advOverallMedio = Math.round(adversarioAtual.jogadores.reduce((acc, j) => acc + j.overall, 0) / 4);
    const chanceMinha = meuOverallMedio / (meuOverallMedio + advOverallMedio);

    consoleLogs.innerHTML += `<div class="log-linha" style="color:#eab308">Carregando Mapa ${mapaAtualIndex + 1}: ${nomeMapa}...</div>`;
    consoleLogs.scrollTop = consoleLogs.scrollHeight;

    setTimeout(() => {
        const ganheiO_Mapa = Math.random() < chanceMinha;
        
        if (ganheiO_Mapa) {
            vitoriasMinhas++;
            document.getElementById("placar-meu").innerText = vitoriasMinhas;
            consoleLogs.innerHTML += `<div class="log-linha">✅ Você venceu no mapa ${nomeMapa}!</div>`;
        } else {
            vitoriasAdversario++;
            document.getElementById("placar-adv").innerText = vitoriasAdversario;
            consoleLogs.innerHTML += `<div class="log-linha" style="color:#f43f5e">❌ ${adversarioAtual.nome} venceu no mapa ${nomeMapa}.</div>`;
        }
        
        mapaAtualIndex++;
        consoleLogs.scrollTop = consoleLogs.scrollHeight;

        if (vitoriasMinhas < 3 && vitoriasAdversario < 3) {
            setTimeout(simularProximoMapa, 1000);
        } else {
            checarResultadoSerie();
        }
    }, 1200);
}

function checarResultadoSerie() {
    const btn = document.getElementById("btn-acao-arena");
    const consoleLogs = document.getElementById("console-logs");
    btn.disabled = false;

    if (vitoriasMinhas === 3) {
        consoleLogs.innerHTML += `<div class="log-linha" style="color:#10b981; font-weight:bold;">SÉRIE FINALIZADA: Você venceu por ${vitoriasMinhas} a ${vitoriasAdversario}!</div>`;
        
        if (faseAtualIndex < FASES.length - 1) {
            faseAtualIndex++;
            btn.innerText = `Avançar para ${FASES[faseAtualIndex]} ➡️`;
            btn.onclick = () => { prepararNovaSerie(); };
        } else {
            document.getElementById("nome-fase").innerText = "🏆 CAMPEÃO! 🏆";
            consoleLogs.innerHTML += `<div class="log-linha">Parabéns! Seu time se tornou o grande campeão!</div>`;
            
            exibirElencoFinalNoLog(consoleLogs);

            btn.innerText = "Jogar Novamente 🔄";
            btn.onclick = () => { window.location.href = "index.html"; };
        }
    } else {
        document.getElementById("nome-fase").innerText = "❌ ELIMINADO ❌";
        consoleLogs.innerHTML += `<div class="log-linha" style="color:#f43f5e; font-weight:bold;">Fim de torneio. Você caiu nas ${FASES[faseAtualIndex]}.</div>`;
        
        exibirElencoFinalNoLog(consoleLogs);

        btn.innerText = "Voltar ao Menu Principal 🔄";
        btn.onclick = () => { window.location.href = "index.html"; };
    }
    consoleLogs.scrollTop = consoleLogs.scrollHeight;
}

function exibirElencoFinalNoLog(targetConsole) {
    const dados = localStorage.getItem("meuTimeDraft");
    if (!dados) return;
    
    const meuTime = JSON.parse(dados);
    
    targetConsole.innerHTML += `<div class="log-linha" style="color:#38bdf8; margin-top:15px; font-weight:bold; border-top: 1px dashed #1f2937; padding-top: 10px;">📋 SEU QUARTETO FINAL (OVR Médio: ${meuOverallMedio}):</div>`;
    
    meuTime.forEach((jog, index) => {
        targetConsole.innerHTML += `
            <div class="log-linha" style="color:#cbd5e1; font-size:0.85rem; padding-left: 10px;">
                Slot ${index + 1}: <strong>${jog.nome}</strong> (OVR: ${jog.overall}) - Origem: ${jog.timeOrigem}
            </div>
        `;
    });
}