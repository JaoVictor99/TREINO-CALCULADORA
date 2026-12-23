// BOTÕES DA CALCULADORA
const BOTOES = document.querySelectorAll('.btn');



// VISOR DA CALCULADORA
const VISOROP = document.getElementById('operacao');
const VISORESULT = document.getElementById('resultado');




// BOTÕES DE LIMPEZA PARA OS NUMEROS
const CLEAN = document.getElementById('limpar');
const OFFALL = document.getElementById('apagar');



const DIVIDIR = document.getElementById('divisor');
const MULTIPLICADOR = document.getElementById('multipli');
const SUBTRACAO = document.getElementById('subtra');
const SOMATORIA = document .getElementById('soma');



 BOTOES.forEach((botao) => {
    botao.addEventListener('click', () => {
         VISOROP.textContent += botao.value;
    });
 });


function clearNumber() {
    CLEAN.addEventListener('click', () => {
    VISORESULT.textContent = '';
});    
};



function turnOf(){
    OFFALL.addEventListener('click', () => {
        VISOROP.textContent = '';
        VISORESULT.textContent = '';
    });
};





function botaumSoma(BOTOES){
    SOMATORIA.addEventListener('click', () => {
        VISORESULT.textContent = BOTOES.value * 2; 
    });
};




turnOf();
clearNumber();
