// ========================================
// ELEMENTOS DO DOM
// ========================================

const canvas = document.getElementById("canvas");
const score = document.getElementById("score");
const recorde = document.getElementById("recorde");
const iniciar = document.getElementById("iniciar");
const reiniciar = document.getElementById("reiniciar");
const gameOverlay = document.getElementById("gameOverlay");
const resultadoJogo = document.getElementById("resultadoJogo");
const pontuacaoFinal = document.getElementById("pontuacaoFinal");
const recordeFinal = document.getElementById("recordeFinal");
const jogarNovamente = document.getElementById("jogarNovamente");

const botoesMobile = document.querySelectorAll(".mobile-controls button");

const ctx = canvas.getContext("2d");


// ========================================
// CONFIGURAÇÕES DO JOGO
// ========================================

const tamanho = 20;
const velocidade = 150;
const pontosPorComida = 10;

const corCobra = "#7ED67E";
const corComida = "#FF6B7A";

const chaveRecorde = "snakeRecorde";

const totalCelulas =
    (canvas.width / tamanho) * (canvas.height / tamanho);


// ========================================
// ESTADO DO JOGO
// ========================================

let quadroAnimacao = null;
let ultimoTempo = 0;
let tempoAcumulado = 0;
let jogoEncerrado = false;
let mudouDirecao = false;

let dx = -tamanho;
let dy = 0;

let cobra = criarCobra();
let cobraAnterior = cobra.slice();
let comida = gerarComida();

let pontuacao = 0;
let maiorPontuacao = Number(localStorage.getItem(chaveRecorde)) || 0;


// ========================================
// GAME LOOP
// ========================================

// A lógica avança em passos fixos.
// A renderização acompanha a atualização do monitor.

function gameLoop(agora) {

    const delta = Math.min(
        Math.max(agora - ultimoTempo, 0),
        velocidade
    );

    ultimoTempo = agora;
    tempoAcumulado += delta;

    while (tempoAcumulado >= velocidade) {

        tempoAcumulado -= velocidade;

        cobraAnterior = cobra.slice();

        moverCobra();

        mudouDirecao = false;

        // Exibe o tabuleiro completo em caso de vitória.
        if (jogoEncerrado) {
            limparCanvas();
            desenharCobra();
            return;
        }

        // Verifica as colisões.
        if (verificarColisaoParede() || verificarColisaoCorpo()) {

            // Preserva o último estado válido do tabuleiro.
            cobra = cobraAnterior;

            desenharTabuleiro();

            gameOver();

            return;
        }
    }

    desenharTabuleiro(tempoAcumulado / velocidade);

    quadroAnimacao = requestAnimationFrame(gameLoop);
}


// ========================================
// RENDERIZAÇÃO DO CANVAS
// ========================================

function limparCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// ----------------------------------------
// PIXEL ART (apenas visual)
// ----------------------------------------

// Cada sprite é uma grade de 10x10 "pixels".
// Cada letra é uma cor da paleta e "." é transparente.
const pixel = tamanho / 10;

const paletaCobra = {
    o: "#2F5D3A",   // contorno
    g: corCobra,    // corpo
    l: "#C2F5B4",   // brilho
    d: "#56A85A",   // sombra
    w: "#FFFFFF",   // olho
    k: "#2B2233",   // pupila
    p: "#FF9EB5"    // bochecha
};

// Segmentos alternados ganham um tom um pouco diferente (listrinhas).
const paletaCobraListra = Object.assign({}, paletaCobra, {
    g: "#9BE38F"
});

const paletaComida = {
    o: "#7A2E3B",   // contorno
    r: corComida,   // maçã
    d: "#D94A5C",   // sombra
    w: "#FFFFFF",   // brilho
    k: "#2B2233",   // olhinhos
    p: "#FFB3C1",   // bochecha
    s: "#7A4A2A",   // cabinho
    f: "#6CCB5F"    // folhinha
};

const spriteCorpo = [
    "..oooooo..",
    ".ollllggo.",
    "olllggggdo",
    "ollgggggdo",
    "ogggggggdo",
    "ogggggggdo",
    "ogggggggdo",
    "oggggggddo",
    ".oddddddo.",
    "..oooooo.."
];

// Cabeça olhando para a direita.
const spriteCabecaDireita = [
    "..oooooo..",
    ".ollggggo.",
    "ollgwwgggo",
    "olggwkgpgo",
    "oggggggggo",
    "oggggggggo",
    "ogggwkgpdo",
    "ogggwwggdo",
    ".oddddddo.",
    "..oooooo.."
];

const spriteComida = [
    "....s.ff..",
    "....sff...",
    ".oooosooo.",
    "orrwrrrrro",
    "orwrrrrrro",
    "orrkrrkrro",
    "orprrrrpdo",
    ".orrrrrdo.",
    "..orrddo..",
    "...oooo..."
];

// Gira um sprite 90° no sentido horário.
function girarSprite(sprite) {

    const n = sprite.length;
    const girado = [];

    for (let y = 0; y < n; y++) {

        let linha = "";

        for (let x = 0; x < n; x++) {
            linha += sprite[n - 1 - x][y];
        }

        girado.push(linha);
    }

    return girado;
}

const spriteCabecaBaixo = girarSprite(spriteCabecaDireita);
const spriteCabecaEsquerda = girarSprite(spriteCabecaBaixo);
const spriteCabecaCima = girarSprite(spriteCabecaEsquerda);

function desenharSprite(sprite, x, y, paleta) {

    const baseX = Math.round(x);
    const baseY = Math.round(y);

    sprite.forEach(function (linha, linhaY) {

        for (let colunaX = 0; colunaX < linha.length; colunaX++) {

            const cor = paleta[linha[colunaX]];

            if (!cor) {
                continue;
            }

            ctx.fillStyle = cor;

            ctx.fillRect(
                baseX + colunaX * pixel,
                baseY + linhaY * pixel,
                pixel,
                pixel
            );
        }
    });
}

// Escolhe a cabeça olhando para onde a cobra está indo.
function spriteDaCabeca() {

    const cabeca = cobra[0];
    const pescoco = cobra[1];

    if (!pescoco) {
        return spriteCabecaEsquerda;
    }

    if (cabeca.x > pescoco.x) return spriteCabecaDireita;
    if (cabeca.x < pescoco.x) return spriteCabecaEsquerda;
    if (cabeca.y > pescoco.y) return spriteCabecaBaixo;

    return spriteCabecaCima;
}

function desenharCobra(progresso = 1) {

    const posicoes = cobra.map(function (segmento, indice) {

        // Um novo segmento nasce na posição da cauda anterior.
        const anterior = cobraAnterior[indice] ||
            cobraAnterior[cobraAnterior.length - 1];

        // Interpolação linear da posição horizontal.
        const x = anterior.x +
            (segmento.x - anterior.x) * progresso;

        // Interpolação linear da posição vertical.
        const y = anterior.y +
            (segmento.y - anterior.y) * progresso;

        return { x: x, y: y };
    });

    // Desenha da cauda para a cabeça, assim a cabeça fica por cima.
    for (let indice = posicoes.length - 1; indice >= 0; indice--) {

        const posicao = posicoes[indice];

        if (indice === 0) {

            desenharSprite(spriteDaCabeca(), posicao.x, posicao.y, paletaCobra);

        } else {

            desenharSprite(
                spriteCorpo,
                posicao.x,
                posicao.y,
                indice % 2 === 0 ? paletaCobra : paletaCobraListra
            );
        }
    }
}

function desenharComida() {

    desenharSprite(spriteComida, comida.x, comida.y, paletaComida);
}

function desenharTabuleiro(progresso = 1) {

    limparCanvas();

    desenharComida();

    desenharCobra(progresso);
}


// ========================================
// MECÂNICAS DO JOGO
// ========================================

function criarCobra() {

    return [
        { x: 100, y: 100 },
        { x: 120, y: 100 },
        { x: 140, y: 100 }
    ];
}

function moverCobra() {

    const novaCabeca = {
        x: cobra[0].x + dx,
        y: cobra[0].y + dy
    };

    cobra.unshift(novaCabeca);

    // Verifica se a cobra encontrou a comida.
    if (novaCabeca.x === comida.x && novaCabeca.y === comida.y) {

        atualizarPontuacao();

        // Verifica se todo o tabuleiro foi preenchido.
        if (cobra.length === totalCelulas) {
            vitoria();
            return;
        }

        comida = gerarComida();

    } else {

        cobra.pop();
    }
}

function gerarComida() {

    let novaComida;

    // Repete até encontrar uma posição livre.
    do {

        novaComida = {

            x: Math.floor(
                Math.random() * (canvas.width / tamanho)
            ) * tamanho,

            y: Math.floor(
                Math.random() * (canvas.height / tamanho)
            ) * tamanho
        };

    } while (cobra.some(function (segmento) {

        return novaComida.x === segmento.x &&
            novaComida.y === segmento.y;

    }));

    return novaComida;
}


// ========================================
// PONTUAÇÃO E RECORDE
// ========================================

function atualizarPontuacao() {

    pontuacao += pontosPorComida;

    score.textContent = pontuacao;

    if (pontuacao > maiorPontuacao) {

        maiorPontuacao = pontuacao;

        localStorage.setItem(chaveRecorde, maiorPontuacao);

        recorde.textContent = maiorPontuacao;
    }
}


// ========================================
// DETECÇÃO DE COLISÕES
// ========================================

function verificarColisaoParede() {

    const cabeca = cobra[0];

    return (
        cabeca.x < 0 ||
        cabeca.x >= canvas.width ||
        cabeca.y < 0 ||
        cabeca.y >= canvas.height
    );
}

function verificarColisaoCorpo() {

    const cabeca = cobra[0];

    return cobra.slice(1).some(function (segmento) {

        return cabeca.x === segmento.x &&
            cabeca.y === segmento.y;

    });
}


// ========================================
// GERENCIAMENTO DA PARTIDA
// ========================================

function cancelarAnimacao() {

    if (quadroAnimacao !== null) {

        cancelAnimationFrame(quadroAnimacao);
    }

    quadroAnimacao = null;

    tempoAcumulado = 0;
}

function iniciarJogo() {

    if (quadroAnimacao !== null || jogoEncerrado) {
        return;
    }

    tempoAcumulado = 0;

    ultimoTempo = performance.now();

    quadroAnimacao = requestAnimationFrame(gameLoop);
}

function reiniciarJogo() {

    cancelarAnimacao();

    jogoEncerrado = false;
    mudouDirecao = false;

    cobra = criarCobra();
    cobraAnterior = cobra.slice();

    dx = -tamanho;
    dy = 0;

    pontuacao = 0;

    score.textContent = pontuacao;

    comida = gerarComida();

    gameOverlay.classList.remove("ativo");

    desenharTabuleiro();

    iniciarJogo();
}

function encerrarJogo(titulo) {

    cancelarAnimacao();

    jogoEncerrado = true;

    mostrarResultado(titulo);
}

function vitoria() {
    encerrarJogo("VOCÊ VENCEU!");
}

function gameOver() {
    encerrarJogo("GAME OVER");
}


// ========================================
// INTERFACE DO JOGO
// ========================================

function mostrarResultado(titulo) {

    resultadoJogo.textContent = titulo;

    pontuacaoFinal.textContent = pontuacao;

    recordeFinal.textContent = maiorPontuacao;

    gameOverlay.classList.add("ativo");
}


// ========================================
// CONTROLES DE MOVIMENTAÇÃO
// ========================================

function mudarDirecao(direcao) {

    // Permite apenas uma mudança de direção por movimento.
    if (mudouDirecao || quadroAnimacao === null) {
        return;
    }

    if (direcao === "ArrowUp" && dy === 0) {

        dx = 0;
        dy = -tamanho;

        mudouDirecao = true;
    }

    if (direcao === "ArrowDown" && dy === 0) {

        dx = 0;
        dy = tamanho;

        mudouDirecao = true;
    }

    if (direcao === "ArrowLeft" && dx === 0) {

        dx = -tamanho;
        dy = 0;

        mudouDirecao = true;
    }

    if (direcao === "ArrowRight" && dx === 0) {

        dx = tamanho;
        dy = 0;

        mudouDirecao = true;
    }
}


// ========================================
// EVENTOS
// ========================================

iniciar.addEventListener("click", iniciarJogo);

reiniciar.addEventListener("click", reiniciarJogo);

jogarNovamente.addEventListener("click", reiniciarJogo);


// CONTROLES MOBILE

botoesMobile.forEach(function (botao) {

    botao.addEventListener("click", function () {

        mudarDirecao(botao.dataset.direction);

    });
});


// CONTROLE DE VISIBILIDADE DA PÁGINA

document.addEventListener("visibilitychange", function () {

    ultimoTempo = performance.now();

});


// CONTROLES PELO TECLADO

document.addEventListener("keydown", function (event) {

    if (
        event.key === "ArrowUp" ||
        event.key === "ArrowDown" ||
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight"
    ) {

        event.preventDefault();

        mudarDirecao(event.key);
    }
});


// ========================================
// INICIALIZAÇÃO
// ========================================

score.textContent = pontuacao;

recorde.textContent = maiorPontuacao;

desenharTabuleiro();