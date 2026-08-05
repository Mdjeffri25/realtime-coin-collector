const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let playerCount = 0;

const game = {
    player1: { x: 100, y: 100, score: 0 },
    player2: { x: 500, y: 300, score: 0 },
    coin: {
        x: Math.floor(Math.random() * 700) + 50,
        y: Math.floor(Math.random() * 400) + 50
    }
};

io.on("connection", (socket) => {

    let role = "Audience";

    if (playerCount === 0) {
        role = "Player1";
        playerCount++;
    } else if (playerCount === 1) {
        role = "Player2";
        playerCount++;
    }

    socket.emit("role", role);

    io.emit("state", game);

    socket.on("move", (data) => {

        if (role === "Player1") {
            game.player1.x = data.x;
            game.player1.y = data.y;
        }

        if (role === "Player2") {
            game.player2.x = data.x;
            game.player2.y = data.y;
        }

        checkCoin();

        io.emit("state", game);

    });

    socket.on("disconnect", () => {
        if (role !== "Audience")
            playerCount--;
    });

});

function checkCoin() {

    if (collision(game.player1, game.coin)) {
        game.player1.score++;
        randomCoin();
        return;
    }

    if (collision(game.player2, game.coin)) {
        game.player2.score++;
        randomCoin();
    }

}

function collision(player, coin) {

    return Math.abs(player.x - coin.x) < 40 &&
           Math.abs(player.y - coin.y) < 40;

}

function randomCoin() {

    game.coin.x = Math.floor(Math.random() * 700) + 50;
    game.coin.y = Math.floor(Math.random() * 400) + 50;

}

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log("Server Started");
});