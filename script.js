let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativasMaximas = 10;
let tentativasRestantes = tentativasMaximas;
let jogoAtivo = true;

const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");

console.log(mensagem);
console.log(tentativas);

tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

function chutar() {
    if (!jogoAtivo) return;

    const input = document.getElementById("palpite");
    const palpite = Number(input.value);

    //Validação
    if (!palpite || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número válido entre 1 e 100.";
        return;
    }

    tentativasRestantes--;

    if(palpite === numeroSecreto) {
        mensagem.textContent = `Você acertou ! O número secreto era ${numeroSecreto}🎉🎉🎉`
        jogoAtivo = false;
    } else if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é maior.🔼"
    } else {
        mensagem.textContent = "O número secreto é menor.🔽"
    }

    tentativas.textContent = `Tentativas Restantes: ${tentativasRestantes}`

    //Verifica Derrota
    if(tentativasRestantes === 0 && palpite !== numeroSecreto){
        mensagem.textContent = `Você perdeu!😔 O número era ${numeroSecreto}`;
        jogoAtivo = false;
    }

    input.value = "";
    input.focus();
}