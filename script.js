window.onload = function () {
    document.getElementById("waitBox").style.display = "block";
};

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function ukryjWszystko() {
    document.getElementById("tieBox").style.display = "none";
    document.getElementById("thinkBox").style.display = "none";
    document.getElementById("lostBox").style.display = "none";
    document.getElementById("wonBox").style.display = "none";
    document.getElementById("waitBox").style.display = "none";
}

function gra(player) {
    document.getElementById("add").src = "img/add.png";
    document.getElementById("add2").src = "img/add2.png";
    document.body.classList.remove("lose");
    document.getElementById("lostBox").classList.remove("shake");
    ukryjWszystko();

    document.getElementById("thinkBox").style.display = "block";

    const opcje = ["rock", "paper", "scissors"];
    const computer = opcje[getRandomInt(3)];

    setTimeout(() => {
        ukryjWszystko();

        if (player === computer) {
            document.getElementById("tieBox").style.display = "block";
        } else if (
            (player === "rock" && computer === "scissors") ||
            (player === "paper" && computer === "rock") ||
            (player === "scissors" && computer === "paper")
        ) {
            document.getElementById("wonBox").style.display = "block";
        } else {
            document.getElementById("lostBox").style.display = "block";
            document.getElementById("lostBox").classList.add("shake");
            document.body.classList.add("lose");
            document.getElementById("add").src = "img/addv1.png";
            document.getElementById("add2").src = "img/addv2.png";
        }
    }, 1000);
}