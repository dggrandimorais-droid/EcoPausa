// Tempos em segundos (Fácil de alterar para a apresentação)
const tempoFoco = 25 * 60; // 25 minutos
const tempoPausa = 5 * 60;  // 5 minutos

// DICA PARA A APRESENTAÇÃO: 
// Se quiser mostrar funcionando rápido para os avaliadores, 
// apague as duas linhas acima e use as duas linhas abaixo:
// const tempoFoco = 5; // 5 segundos
// const tempoPausa = 5; // 5 segundos

let tempoAtual = tempoFoco;
let intervalo = null;
let estaRodando = false;
let modoFocoAtivo = true;

const elementoTimer = document.getElementById('timer');
const elementoStatus = document.getElementById('status');
const botaoStart = document.getElementById('startBtn');

// Atualiza o texto do cronômetro na tela
function atualizarDisplay() {
    let minutos = Math.floor(tempoAtual / 60);
    let segundos = tempoAtual % 60;
    
    // Adiciona um zero à esquerda se for menor que 10 (ex: 09:05)
    minutos = minutos < 10 ? '0' + minutos : minutos;
    segundos = segundos < 10 ? '0' + segundos : segundos;
    
    elementoTimer.textContent = `${minutos}:${segundos}`;
}

// Inicia ou pausa o cronômetro
function iniciarPausar() {
    if (estaRodando) {
        clearInterval(intervalo);
        botaoStart.textContent = "Continuar";
        estaRodando = false;
    } else {
        estaRodando = true;
        botaoStart.textContent = "Pausar";
        intervalo = setInterval(() => {
            tempoAtual--;
            atualizarDisplay();

            if (tempoAtual <= 0) {
                trocarModo();
            }
        }, 1000); // 1000 milissegundos = 1 segundo
    }
}

// Troca entre Foco e Pausa
function trocarModo() {
    clearInterval(intervalo);
    estaRodando = false;
    botaoStart.textContent = "Iniciar";
    
    // Alerta sonoro simples do próprio navegador
    alert("O tempo acabou! O modo vai ser alterado.");

    modoFocoAtivo = !modoFocoAtivo; // Inverte o modo

    if (modoFocoAtivo) {
        // Volta pro foco
        tempoAtual = tempoFoco;
        elementoStatus.textContent = "Modo Foco";
        document.body.classList.remove('modo-pausa');
    } else {
        // Vai pra pausa (Tela Preta)
        tempoAtual = tempoPausa;
        elementoStatus.textContent = "Modo Pausa - Descanse";
        document.body.classList.add('modo-pausa');
    }
    
    atualizarDisplay();
}

// Reseta o cronômetro para o início
function resetar() {
    clearInterval(intervalo);
    estaRodando = false;
    modoFocoAtivo = true;
    tempoAtual = tempoFoco;
    botaoStart.textContent = "Iniciar";
    elementoStatus.textContent = "Modo Foco";
    document.body.classList.remove('modo-pausa');
    atualizarDisplay();
}

// Inicializa a tela com o tempo correto
atualizarDisplay();