const caixaInput = document.getElementById("inputNumber")
const button = document.getElementById("inputButton")
let result = document.querySelector(".result")
let numeroSecreto = Math.floor(Math.random() * 100) + 1


// As funções do programa foram divididas em 3 etapas para melhorar a escalabilidade e a manutenção. entrada, validação/processamento, saída.
// o array do processamento tem, como primeiro item o numero retornado, e o status da operação.

button.addEventListener("click", exibirDados)

function receberDados(){
    let valorInput = Number(caixaInput.value)
    return valorInput
}
function validarDados(){
    numero = receberDados()
    if(numero <= 0 || numero > 100){
        window.alert("Digite um número entre 1 e 100!")
        return [numero, false]
        
    }
    else{
        return [numero, true]
    }
}
function exibirDados(){
    let resultadoValidacao = validarDados()
    rNum = resultadoValidacao[0]
    rRes = resultadoValidacao[1]

    if(rRes){
        if(rNum > numeroSecreto){
            result.textContent = `O Número ${rNum} é maior que o número secreto!`
        }
        else if(rNum < numeroSecreto){
            result.textContent = `O Número ${rNum} é menor que o número secreto!`
        }
        else{
            result.textContent = `Você acertou o número secreto, ${numeroSecreto}, Parabéns!`
        }
    }
    else{
        result.textContent = "Tente Novamente."
    }
}
// se n converter
    // qualquer coisa retorna string
    // se nn tiver nada retorna string
    // retorna literalmente nada
    // da pra manda numeros maiores ou menores q 100

// se converter pra numero
    // se n digitar nada retorna 0 !!! ( vamos usar pra verificar se o usuario deixou de digitar )
    // da pra mandar numeros maiores ou menores q 100

