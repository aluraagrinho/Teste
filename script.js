// Controle de Tamanho da Fonte
let currentFontSize = 16;
const body = document.body;

document.getElementById('btn-increase').addEventListener('click', () => {
    if (currentFontSize < 24) { // Limite máximo para não quebrar o layout
        currentFontSize += 2;
        body.style.setProperty('--font-size-base', currentFontSize + 'px');
    }
});

document.getElementById('btn-decrease').addEventListener('click', () => {
    if (currentFontSize > 12) { // Limite mínimo
        currentFontSize -= 2;
        body.style.setProperty('--font-size-base', currentFontSize + 'px');
    }
});

// Alternador de Tema (Claro/Escuro)
const themeBtn = document.getElementById('btn-theme');
themeBtn.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
    } else {
        body.setAttribute('data-theme', 'dark');
    }
});

// Leitor de Tela (Texto para Voz - TTS)
const ttsBtn = document.getElementById('btn-tts');
let isReading = false;
let synth = window.speechSynthesis;
let utterance;

ttsBtn.addEventListener('click', () => {
    // Se já estiver lendo, ele para
    if (isReading) {
        synth.cancel();
        isReading = false;
        ttsBtn.textContent = "Ouvir 🔊";
        return;
    }

    // Pega o texto principal da página para ler
    const textToRead = document.getElementById('content-to-read').innerText;
    utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'pt-BR';

    utterance.onend = () => {
        isReading = false;
        ttsBtn.textContent = "Ouvir 🔊";
    };

    synth.speak(utterance);
    isReading = true;
    ttsBtn.textContent = "Parar 🛑";
});
