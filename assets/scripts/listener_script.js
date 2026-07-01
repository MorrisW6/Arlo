function updateOverlay() {
    overlay.style.left = x * SPACE + (OFFSET) * (x - 1) + "px";
    overlay.style.top = y * SPACE + 6 + (OFFSET) * (y - 1) + "px";
}

const overlay = document.getElementById("overlay");
const SPACE = 28;
const OFFSET = 10;
const leftGame = document.querySelector("#left-button")
const rightGame = document.querySelector("#right-button")
const upGame = document.querySelector("#up-button")
const downGame = document.querySelector("#down-button")
const CDown = document.querySelector("#Cdown-button")
const CUp = document.querySelector("#Cup-button")
const CLeft = document.querySelector("#Cleft-button")
const CRight = document.querySelector("#Cright-button")
let x = 8;
let y = 8;
updateOverlay();


downGame.addEventListener("click", () => {
    if (y !== 15) {
        const div = document.createElement("div");
        div.classList.add("marker")
        div.style.left = x * SPACE + (OFFSET) * (x - 1) + "px";
        div.style.top = y * SPACE + 6 + (OFFSET) * (y - 1) + "px";
    const board = document.getElementById("board");
    board.appendChild(div);
    y = y + 1;
    updateOverlay();
}
    else {
        console.log("Can't go down")
    }
})

upGame.addEventListener("click", () => {
    if (y !== 1) {
        const div = document.createElement("div");
        div.classList.add("marker")
        div.style.left = x * SPACE + (OFFSET) * (x - 1) + "px";
        div.style.top = y * SPACE + 6 + (OFFSET) * (y - 1) + "px";
    const board = document.getElementById("board");
    board.appendChild(div);
    y = y - 1;
    updateOverlay();
    }
    else {
        console.log("Can't go up")
    }
})

leftGame.addEventListener("click", () => {
    if (x !== 1) {
        const div = document.createElement("div");
        div.classList.add("marker")
        div.style.left = x * SPACE + (OFFSET) * (x - 1) + "px";
        div.style.top = y * SPACE + 6 + (OFFSET) * (y - 1) + "px";
    const board = document.getElementById("board");
    board.appendChild(div);
    x = x - 1;
    updateOverlay();
    }
    else {
        console.log("Can't go left")
    }


})

rightGame.addEventListener("click", () => {
    if (x !== 15) {
        const div = document.createElement("div");
        div.classList.add("marker")
        div.style.left = x * SPACE + (OFFSET) * (x - 1) + "px";
        div.style.top = y * SPACE + 6 + (OFFSET) * (y - 1) + "px";
    const board = document.getElementById("board");
    board.appendChild(div);
    x = x + 1;
    updateOverlay();
    }
    else {
        console.log("Can't go right")
    }
})


CDown.addEventListener("click", () => {
const allMarkers = document.querySelectorAll(".marker")
for (let i = 0; i < allMarkers.length; i++) {

    let theY = parseInt(allMarkers[i].style.top)
    theY = theY + OFFSET + SPACE;
    allMarkers[i].style.top = theY + "px";

}
    y = y + 1;
    updateOverlay();
})

CUp.addEventListener("click", () => {
const allMarkers = document.querySelectorAll(".marker")
for (let i = 0; i < allMarkers.length; i++) {

    let theY = parseInt(allMarkers[i].style.top)
    theY = theY - OFFSET - SPACE;
    allMarkers[i].style.top = theY + "px";

}
    y = y - 1;
    updateOverlay();
})

CRight.addEventListener("click", () => {
const allMarkers = document.querySelectorAll(".marker")
for (let i = 0; i < allMarkers.length; i++) {

    let theX = parseInt(allMarkers[i].style.left)
    theX = theX + OFFSET + SPACE;
    allMarkers[i].style.left = theX + "px";

}
    x = x + 1;
    updateOverlay();
})

CLeft.addEventListener("click", () => {
const allMarkers = document.querySelectorAll(".marker")
for (let i = 0; i < allMarkers.length; i++) {

    let theX = parseInt(allMarkers[i].style.left)
    theX = theX - OFFSET - SPACE;
    allMarkers[i].style.left = theX + "px";

}
    x = x - 1;
    updateOverlay();
})