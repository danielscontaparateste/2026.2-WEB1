var sorteado;

function sortearNumero(min_number,max_number){
    sorteado = min_number + Math.floor(Math.random()*(max_number+1));
}

function user_choice(){
    const lbl = document.createElement("label");
    lbl.textContent = "Qual o número sorteado?";
    const btx = document.createElement("input");
    btx.setAttribute("type","text");
    btx.setAttribute("id","btx");

    document.getElementById("game_output").appendChild(lbl);
    document.getElementById("game_output").appendChild(btx);

} 

function create_game(){
    // console.log('ok');
    var x = Number(document.getElementById("iptX").value);
    // console.log(x);

    var box_numbers = document.createElement("div");
    box_numbers.setAttribute("id","box_numbers");
    box_numbers.style.display = "flex";
    box_numbers.style.flexFlow = "row";
    box_numbers.style.flexWrap = "wrap";

    for (var k=0; k<x; k++){
        var box = document.createElement("div");
        box.setAttribute("class","box");
        box.innerHTML = k+1;
        box_numbers.appendChild(box);
    }

    document.querySelector("#game_boxes").appendChild(box_numbers);   
    
    document.getElementById("btnMostrar").disabled = true;

    sortearNumero(0,x);
    console.log(`Número sorteado : ${sorteado}`);

    user_choice();

    // var msg = "";
    // for (var k=0; k<x; k++){
    //     // console.log(k);
    //     msg = msg + (k+1) + "</br>";
    // }

    // console.log(k);

    // document.querySelector("#spnMsg").innerHTML = msg;
    // document.querySelector("#spnMsg").textContent = msg;
}

function exit_game(){
    document.getElementById("formX").reset();
    document.getElementById("btnMostrar").disabled = false;
    document.getElementById("box_numbers").remove();
    // document.querySelector("#spnMsg").innerHTML = "";   
    document.getElementById("game_output").innerHTML = "";
}