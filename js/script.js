const questions = {
    start: {
        text: "O pássaro tem bico curto?",
        options: [
            { text: "Sim", nextStep: "bicoCurto" },
            { text: "Não", nextStep: "bicoLongo" }
        ]
    },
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
            { text: "Sim", nextStep: "temTopete" }, 
            { text: "Não", result: "Pássaro E" }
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
    const optionsDiv = document.getElementById("options");
    const questionText = document.getElementById("question-text");

    if (!step) {
        showInputForm();
        return;
    }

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

function showInputForm() {
    document.getElementById("question-container").classList.add("hidden");
    document.getElementById("input-container").classList.remove("hidden");
}

function saveManualBird() {
    const val = document.getElementById("bird-input").value.trim();
    if(val) showResult("Pássaro " + val.toUpperCase());
}

function showResult(bird) {
    document.getElementById("question-container").classList.add("hidden");
    document.getElementById("input-container").classList.add("hidden");
    document.getElementById("result-container").classList.remove("hidden");
    document.getElementById("confirmation-section").classList.remove("hidden");
    document.getElementById("feedback-section").classList.add("hidden");
    document.getElementById("bird-name").innerText = bird;
}

function finalFeedback(isCorrect) {
    const feedbackText = document.getElementById("feedback-text");
    document.getElementById("confirmation-section").classList.add("hidden");
    document.getElementById("feedback-section").classList.remove("hidden");

    if (isCorrect) {
        feedbackText.innerText = "Eu já sabia!";
        feedbackText.style.color = "#28a745";
    } else {
        feedbackText.innerText = "Que pena!";
        feedbackText.style.color = "#dc3545";
    }
}

function resetGame() {
    currentStep = "start";
    document.getElementById("bird-input").value = "";
    document.getElementById("question-container").classList.remove("hidden");
    document.getElementById("result-container").classList.add("hidden");
    document.getElementById("input-container").classList.add("hidden");
    renderStep();
}

document.addEventListener("DOMContentLoaded", renderStep);