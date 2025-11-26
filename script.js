document.getElementById("theme-toggle").addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

// objeto
const ieda = {
    nome: "Ieda Bavaresco",
    idade: 59,
    profissao: "Consultora Financeira",
    hobbie: "Cuidar do jardim"
};

console.log("Objeto da Ieda:", ieda);

// aray
const nomes = ["Pedro", "João", "Ieda", "Ricardo"];
const momentosEspeciais = [
    "Viagem para a praia",
    "Jantar em família",
    "Aniversário do Pedro",
    "Ano novo juntos"
];

console.log("Nomes:", nomes);
console.log("Momentos especiais:", momentosEspeciais);

// nome familia
const familiaMatriz = [
    ["Pedro", 15],
    ["João", 21],
    ["Ieda", 59],
    ["Ricardo", 59]
];

console.log("Matriz da família:");
console.log(familiaMatriz);

// dom, veneto e if/else
const frase = document.createElement("p");
frase.innerText = "A Família Bavaresco é cheia de histórias!";
frase.style.display = "none";
document.body.appendChild(frase);

document.getElementById("mostrarFrase").addEventListener("click", () => {
    if (frase.style.display === "none") {
        frase.style.display = "block";
    } else {
        frase.style.display = "none";
    }
});

// switch
document.getElementById("mensagemBtn").addEventListener("click", () => {
    const escolha = prompt("Escolha: Pedro, João, Ieda ou Ricardo");

    switch (escolha) {
        case "Pedro":
            alert(" Tenha um ótimo dia!");
            break;
        case "João":
            alert("Abraço!");
            break;
        case "Ieda":
            alert("Te desejo muita paz!");
            break;
        case "Ricardo":
            alert("Tenha forças e motivação!");
            break;
        default:
            alert("Esse familiar não existe na lista.");
            break;
    }
});

// for
const listaNomes = document.createElement("ul");
document.body.appendChild(listaNomes);

for (let i = 0; i < nomes.length; i++) {
    const item = document.createElement("li");
    item.innerText = nomes[i];
    listaNomes.appendChild(item);
}

// while
let contador = 1;

while (contador <= 3) {
    console.log(`Fato legal ${contador} sobre a família Bavaresco`);
    contador++;
}
