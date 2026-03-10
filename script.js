console.log("=======================================");
console.log("Criando e Extraindo Dados 📁");

let nomeSujo = "Mariana Oliveira";
const formatarNomeParaExibicao = (nomeSujo) => {

    const nomeLimpo = nomeSujo.trim().toLowerCase();
    const partes = nomeLimpo.split(" ");
    // Pega o primeiro e o último nome com elegância
    const primeiroNome = partes[0];
    const ultimoNome = partes[partes.length - 1];
    return `${primeiroNome} ${ultimoNome}`.toUpperCase();

};

console.log(formatarNomeParaExibicao(nomeSujo));

console.log("=======================================");
console.log("Formatando para o Usuário (Clean Code) 📁");

const agora = new Date(); // Data e hora exata do sistema
console.log(agora.getFullYear()); // 2024
console.log(agora.getMonth()); // 2 (Se for Março, retorna 2!)
console.log(agora.getDate()); // 15 (Dia do mês)
console.log(agora.getDay()); // 5 (Dia da semana: 0=Dom, 1=Seg...)

console.log("=======================================");
console.log("O Exemplo Matador: Cálculo de Diferença de Dias 📁");

const dataHoje = new Date();
const dataVencimento = new Date("2024-03-25");
// A diferença em milissegundos
const diferencaEmMS = dataVencimento - dataHoje;
// Converter milissegundos para dias: (1000ms * 60s * 60m * 24h)
const diferencaEmDias = Math.ceil(diferencaEmMS / (1000 * 60 * 60 * 24));
if (diferencaEmDias < 0) {
    console.log(`Boleto vencido há ${Math.abs(diferencaEmDias)} dias!`);
} else {
    console.log(`Faltam ${diferencaEmDias} dias para o vencimento.`);
}

console.log("=======================================");
console.log("Trate o nome do cliente para que fique apenas o primeiro e o último nome em formato");

const cliente = " josé ramiro da silva ";
const valorTransacao = 1550.45;
const dataDeVencimento = "2026-05-10";

const formatarNome = (novoNome) => {
    const nomeLimpo = novoNome.trim().toLowerCase();
    const partes = nomeLimpo.split(" ");

    const primeiroNome = partes[0];
    const ultimoNome = partes[partes.length - 1];

    const capitalizar = (s) => s.charAt(0).toUpperCase() + s.slice(1);

    return `${capitalizar(primeiroNome)} ${capitalizar(ultimoNome)}`;
};

console.log(formatarNome(cliente));

console.log("=======================================");
console.log("Converta a string valorTransacao em um número real (float), trocando a vírgula por ponto");

console.log(Math.round(valorTransacao)); // 11 (Padrão: .5 pra cima, .4 pra baixo)

console.log("=======================================");
console.log("Crie um Token de Segurança que seja: ID- + um número aleatório de 1000 a 9999 + - + os dois últimos dígitos do ano atual.");

const gerarToken = () => {

    const numeroAleatorio = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;

    const anoAtual = new Date().getFullYear().toString().slice(-2);

    return `ID-${numeroAleatorio}-${anoAtual}`;
};

const tokenSeguranca = gerarToken();
console.log(`Token de Segurança: ${tokenSeguranca}`);

console.log("=======================================");
console.log("Se a data atual for maior que a dataVencimento , aplique uma multa de 10%, use Math.ceil para arredondar o valor final para o próximo inteiro).");

const valorDaTransacao = "1550,45";
const dataDoVencimento = "2026-05-10";

const calcularTotalComMulta = (valorStr, dataVencStr) => {
    let valor = parseFloat(valorStr.replace(",", "."));

    const hoje = new Date();
    const vencimento = new Date(dataVencStr);

    if (hoje > vencimento) {
        const multa = valor * 0.10; // 10%
        valor += multa;

        valor = Math.ceil(valor);
        console.log("⚠️ Boleto atrasado! Multa de 10% aplicada.");
    } else {
        console.log("✅ Boleto em dia. Sem acréscimos.");
    }

    return valor;
};

const valorFinal = calcularTotalComMulta(valorDaTransacao, dataDoVencimento);
console.log(`Valor Final: R$ ${valorFinal}`);