const questions = {
    start: {
        text: "O pássaro tem bico curto?",
        options: [
            { text: "Sim", nextStep: "bicoCurto" },
            { text: "Não", nextStep: "bicoLongo" }
        ]
    },
    // Ramo do Sim (1)
    bicoCurto: {
        text: "Tem preto?",
        options: [
            { text: "Sim", nextStep: "temPretoCurto" },
            { text: "Não", nextStep: "bicoBrancoCheck" }
        ]
    },
    temPretoCurto: {
        text: "Tem pelo (penas) branco?",
        options: [
            { text: "Não", result: "Pássaro E" },
            { text: "Sim", nextStep: "temTopete" }
        ]
    },
    temTopete: {
        text: "Tem topete?",
        options: [
            { text: "Sim", result: "Pássaro P" },
            { text: "Não", result: "Pássaro O" }
        ]
    },
    bicoBrancoCheck: {
        text: "Tem bico branco?",
        options: [
            { text: "Sim", result: "Pássaro B" },
            { text: "Não", result: "Pássaro F" }
        ]
    },
    // Ramo do Não (1.2)
    bicoLongo: {
        text: "Ele possui o bico reto?",
        options: [
            { text: "Sim", nextStep: "bicoReto" },
            { text: "Não", nextStep: "bicoNaoReto" }
        ]
    },
    bicoReto: {
        text: "Tem preto?",
        options: [
            { text: "Sim", nextStep: "retoComPreto" },
            { text: "Não", nextStep: "retoSemPreto" }
        ]
    },
    retoSemPreto: {
        text: "Tem azul?",
        options: [
            { text: "Sim", result: "Pássaro K" },
            { text: "Não", result: "Pássaro L" }
        ]
    },
    retoComPreto: {
        text: "Tem bico laranja?",
        options: [
            { text: "Sim", result: "Pássaro C" },
            { text: "Não", nextStep: "temVermelho" }
        ]
    },
    temVermelho: {
        text: "Tem vermelho?",
        options: [
            { text: "Sim", result: "Pássaro M" },
            { text: "Não", result: "Pássaro A" }
        ]
    },
    // Ramo 1.3
    bicoNaoReto: {
        text: "Tem branco?",
        options: [
            { text: "Sim", nextStep: "comBranco" },
            { text: "Não", nextStep: "semBranco" }
        ]
    },
    comBranco: {
        text: "Bico para cima?",
        options: [
            { text: "Sim", result: "Pássaro D" },
            { text: "Não", nextStep: "eRosa" }
        ]
    },
    eRosa: {
        text: "É rosa?",
        options: [
            { text: "Sim", result: "Pássaro H" },
            { text: "Não", result: "Pássaro A" }
        ]
    },
    semBranco: {
        text: "Tem verde?",
        options: [
            { text: "Sim", result: "Pássaro J" },
            { text: "Não", nextStep: "pretoFinal" }
        ]
    },
    pretoFinal: {
        text: "Tem preto?",
        options: [
            { text: "Sim", result: "Pássaro I" },
            { text: "Não", result: "Pássaro N" }
        ]
    }
};

let currentStep = "start";

function renderStep() {
    const step = questions[currentStep];
    const questionText = document.getElementById("question-text");
    const optionsDiv = document.getElementById("options");

    questionText.innerText = step.text;
    optionsDiv.innerHTML = "";

    step.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt.text;
        btn.onclick = () => {
            if (opt.result) {
                showResult(opt.result);
            } else {
                currentStep = opt.nextStep;
                renderStep();
            }
        };
        optionsDiv.appendChild(btn);
    });
}

function showResult(bird) {
    document.getElementById("question-container").classList.add("hidden");
    document.getElementById("result-container").classList.remove("hidden");
    document.getElementById("bird-name").innerText = bird;
}

function resetGame() {
    currentStep = "start";
    document.getElementById("question-container").classList.remove("hidden");
    document.getElementById("result-container").classList.add("hidden");
    renderStep();
}

// Inicia o jogo
renderStep();