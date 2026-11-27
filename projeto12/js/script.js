// Variáveis globais

const nota_max = 10;
const nota_min = 0;


function aprovacao(){

    const nota = Number(document.querySelector("#iptNota").value);

    console.log(`Nota fornecida ${nota}`);

    if ( (nota>nota_max) || (nota<nota_min) ){
        console.log(`A nota ${nota} está fora da faixa`)
        return; 
    }

    let status;
    if (nota < 5){
        status = "reprovado";
    }else if (nota < 7){
        status = "final";
    }else{
        status = "aprovado";
    }

    const msgStatus = document.createElement("span");
    msgStatus.setAttribute("id","aprRes");
    msgStatus.textContent = "O aluno foi "+status;

    document.getElementById("container").appendChild(msgStatus);

    //Desabilitar o botao
    document.getElementById("btnAprovacao").disabled = true; 
}

function limparResposta(){
    if (document.getElementById("aprRes")) 
        document.getElementById("aprRes").remove();

    document.getElementById("btnAprovacao").disabled = false; 
}
