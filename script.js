const cotacaoDoDolar = 5.97;

const valorReal = document.getElementById("valor-real");
const valorDolar = document.getElementById("valor-dolar");
const botaoConverter = document.getElementById("converter");

botaoConverter.addEventListener("click", () => {
    const reais = Number(valorReal.value);

    if (valorReal.value === "" || !Number.isFinite(reais) || reais < 0) {
        valorDolar.value = "";
        return;
    }

    valorDolar.value = (reais / cotacaoDoDolar).toFixed(2);
});