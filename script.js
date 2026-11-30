function mensagem (){
    alert ("voce clicou no botao!");
}

function mudaCor(){
    document.body.style.backgroundColor="#000000";
    document.body.style.fontSize="300px";
}

function verificar(){
    let numberSecreto=Math.floor (Math.random() *10)+1;

    let palpite=document.getElementById("palpite").value;
    let resultado=document.getElementById("resultado");
    if (palpite==numeroSecreto){
        resultado.textContent="acertou!!!!!!!!! o numero era" + numeroSecreto + "!"; 
    }else if (palpite <numeroSecreto){
        resultado.textContent="muito baixo! tente um maior";
    }else(
        resultado.textContent="muito alto! tente um menor" 

    )
}