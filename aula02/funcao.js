function Multiplicanumeros() {
    let n1 = 3;
    let n2 = 3;

    console.log(n1 * n2);
    // + (soma) - (subtração)
    // * (Multiplicação) / (divisão)
    // ^ (potência) % (sobra de divisão)
}
Multiplicanumeros();

function Multiplicomparamentos(v1, v2) {
    console.log(v1 , " x " , v2 , " = " , v1 = v2);
}

Multiplicomparamentos(3, 4);
Multiplicomparamentos(5, 5);
Multiplicomparamentos(4, 7);

function equacaodeburro(x, y, z) {
    let resultado = (x + y) / z;
    return resultado

}

console.log(equacaodeburro(2,3,7));

const equacaodetonto = (x, y, z, w) => {
    return resultado = (x + y)*(z + w)/2;
}
console.log("o resultado é:" , equacaodetonto(3, 5, 7, 9))