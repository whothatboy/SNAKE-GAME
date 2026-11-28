// ========================================
// EFEITOS SONOROS (estilo 8-bit)
// ========================================

// Os sons são gerados na hora com a Web Audio API,
// então não é preciso nenhum arquivo de áudio.
//
// Este arquivo não altera a lógica do jogo: ele apenas
// "envolve" algumas funções do script.js para tocar um
// som depois que elas fazem o trabalho original.

let audioCtx = null;

const volumeGeral = 0.12;

function obterAudio() {

    // O navegador só libera áudio depois de uma interação do jogador.
    if (audioCtx === null) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }

    return audioCtx;
}

// Toca uma notinha: frequência inicial -> final, duração em segundos.
function tocarNota(freqInicio, freqFim, duracao, atraso = 0, tipo = "square") {

    const audio = obterAudio();
    const inicio = audio.currentTime + atraso;

    const oscilador = audio.createOscillator();
    const ganho = audio.createGain();

    oscilador.type = tipo;
    oscilador.frequency.setValueAtTime(freqInicio, inicio);
    oscilador.frequency.exponentialRampToValueAtTime(freqFim, inicio + duracao);

    ganho.gain.setValueAtTime(volumeGeral, inicio);
    ganho.gain.exponentialRampToValueAtTime(0.0001, inicio + duracao);

    oscilador.connect(ganho);
    ganho.connect(audio.destination);

    oscilador.start(inicio);
    oscilador.stop(inicio + duracao + 0.02);
}

function somVirar() {
    tocarNota(520, 760, 0.05);
}

function somComer() {
    tocarNota(660, 660, 0.07, 0);
    tocarNota(990, 990, 0.07, 0.07);
    tocarNota(1320, 1320, 0.12, 0.14);
}

function somGameOver() {
    tocarNota(440, 415, 0.18, 0, "triangle");
    tocarNota(370, 349, 0.18, 0.2, "triangle");
    tocarNota(294, 147, 0.5, 0.4, "triangle");
}

function somVitoria() {
    [523, 659, 784, 1047, 784, 1047].forEach(function (freq, i) {
        tocarNota(freq, freq, 0.12, i * 0.12);
    });
}


// ========================================
// LIGANDO OS SONS ÀS FUNÇÕES DO JOGO
// ========================================

const mudarDirecaoOriginal = mudarDirecao;

mudarDirecao = function (direcao) {

    const jaTinhaMudado = mudouDirecao;

    mudarDirecaoOriginal(direcao);

    // Só toca se a direção realmente mudou.
    if (!jaTinhaMudado && mudouDirecao) {
        somVirar();
    }
};

const atualizarPontuacaoOriginal = atualizarPontuacao;

atualizarPontuacao = function () {
    atualizarPontuacaoOriginal();
    somComer();
};

const gameOverOriginal = gameOver;

gameOver = function () {
    gameOverOriginal();
    somGameOver();
};

const vitoriaOriginal = vitoria;

vitoria = function () {
    vitoriaOriginal();
    somVitoria();
};
