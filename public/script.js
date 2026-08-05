const socket = io();

let role="";

let x=100;
let y=100;

const p1=document.getElementById("player1");
const p2=document.getElementById("player2");
const coin=document.getElementById("coin");

socket.on("role", (r) => {

    role = r;

    document.getElementById("role").innerHTML = r;

    if(role === "Player1"){
        x = 100;
        y = 100;
    }

    if(role === "Player2"){
        x = 500;
        y = 300;
    }

});

document.addEventListener("keydown",(e)=>{

    if(role==="Audience")
        return;

    if(role==="Player1"){

        if(e.key==="ArrowRight") x+=10;
        if(e.key==="ArrowLeft") x-=10;
        if(e.key==="ArrowUp") y-=10;
        if(e.key==="ArrowDown") y+=10;

    }

    if(role==="Player2"){

        if(e.key==="d") x+=10;
        if(e.key==="a") x-=10;
        if(e.key==="w") y-=10;
        if(e.key==="s") y+=10;

    }

    socket.emit("move",{

        x,
        y

    });

});

socket.on("state",(game)=>{

    p1.style.left = game.player1.x + "px";
    p1.style.top  = game.player1.y + "px";

    p2.style.left = game.player2.x + "px";
    p2.style.top  = game.player2.y + "px";

    coin.style.left = game.coin.x + "px";
    coin.style.top  = game.coin.y + "px";

    document.getElementById("p1score").innerHTML = game.player1.score;
    document.getElementById("p2score").innerHTML = game.player2.score;

    if(role === "Player1"){
        x = game.player1.x;
        y = game.player1.y;
    }

    if(role === "Player2"){
        x = game.player2.x;
        y = game.player2.y;
    }

});