function updateGameBoard() {

    // Check if there was a previous location
    if (document.querySelector(".selected") !== null) {
        // If it there was a location before, then the previous location must be found
        // Then its "selected" class is removed
        const previousPoint = document.querySelector(".selected");
        tracked.push(previousPoint.id);
        previousPoint.classList.add("tracked");
        previousPoint.classList.remove("selected")
    }

    // After the previous location was dealt with, a new point is made by using currentPoint and it is given the class ".selected"
    const selectedPoint = document.querySelector(`#${currentPoint}`)
    selectedPoint.classList.add("selected");

}

let currentPoint = "a1";
const startGame = document.querySelector("#start-button")
const leftGame = document.querySelector("#left-button")
const rightGame = document.querySelector("#right-button")
const upGame = document.querySelector("#up-button")
const downGame = document.querySelector("#down-button")

// First we obtain all elements which have the obstacle class
const obstaclesNodes = document.querySelectorAll(".obstacle")
let tracked = []
// Then we need to make an array which contains only the ids using this loop
let obstacles = [];
for (let i = 0; i < obstaclesNodes.length; i++) {
    obstacles.push(obstaclesNodes[i].id);
}


startGame.addEventListener("click", () => {
    currentPoint = document.getElementById("startInput").value;
    if (obstacles.includes(currentPoint)) {
        currentPoint.value = "Can't be obstacle"
    }
    else {
    updateGameBoard();
    }
})

downGame.addEventListener("click", () => {
    // We check if we still have space to go down or not
    if (currentPoint[2] === undefined || ((Number(currentPoint[2])) + 10*(Number(currentPoint[1])) < 15) ) {
        // If we had space then we will take the current column, turn it into a number and add 1 to it
        let columnNow = Number(currentPoint[1])
        if (currentPoint[2] !== undefined) {
            columnNow = Number(currentPoint[2]) + 10*(Number(currentPoint[1]))
        }      
        // Then we store it in a temp variable
        let tempPoint = currentPoint[0] + (columnNow + 1);
        // We check if that variable is same as an obstacle
        if (obstacles.includes(tempPoint)) {
            console.log("Cannot move into obstacles")
        }
        else if (tracked.includes(tempPoint)) {
            console.log("Cannot move into tracked points")
        }
        else {
            // If it was not an obstacle then the global currentPoint is updated
            currentPoint = tempPoint;
            // At last we will update the board
            updateGameBoard();
        }
    }

    else {
        console.log("No more down actions")
    }
})

upGame.addEventListener("click", () => {
    // We check if we still have space to go up or not
    if (currentPoint[2] === undefined && currentPoint[1] <= 1) {
        console.log("No more up actions")
    }
    else {
        // If we had space then we will take the current column, turn it into a number and subtract 1 from it
        let columnNow = Number(currentPoint[1])
        if (currentPoint[2] !== undefined) {
            columnNow = Number(currentPoint[2]) + 10*(Number(currentPoint[1]))
        }
        // Then we store it in a temp variable
        let tempPoint = currentPoint[0] + (columnNow - 1);
        // We check if that variable is same as an obstacle
        if (obstacles.includes(tempPoint)) {
            console.log("Cannot move into obstacles")
        }
        else if (tracked.includes(tempPoint)) {
            console.log("Cannot move into tracked points")
        }
        else {
            // If it was not an obstacle then the global currentPoint is updated
            currentPoint = tempPoint;
            // At last we will update the board
            updateGameBoard();
        }
    }
})

rightGame.addEventListener("click", () => {
    // We check if we still have space to go right or not
    if (currentPoint[0] !== "o") {
        // If we had space, we will turn our row alphabet to a ascii value and add 1 to it
        let rowNow = String.fromCharCode(currentPoint[0].charCodeAt(0) + 1);
        // Then we store it in a temp variable
        let tempPoint = rowNow + currentPoint[1];
        if (currentPoint[2] !== undefined) {
            tempPoint = rowNow + currentPoint[1] + currentPoint[2];
        }
        // We check if that variable is same as an obstacle
        if (obstacles.includes(tempPoint)) {
            console.log("Cannot move into obstacles")
        }
        else if (tracked.includes(tempPoint)) {
            console.log("Cannot move into tracked points")
        }
        else {
            // If it was not an obstacle then the global currentPoint is updated
            currentPoint = tempPoint;
            // At last we will update the board
            updateGameBoard();
        }
    }
    else {
        console.log("No more right actions")
    }
})

leftGame.addEventListener("click", () => {
    // We check if we still have space to go down or not
    if (currentPoint[0] !== "a") {
        // If we had space, we will turn our row alphabet to a ascii value and subtract 1 from it
        let rowNow = String.fromCharCode(currentPoint[0].charCodeAt(0) - 1);
        // Then we store it in a temp variable
        let tempPoint = rowNow + currentPoint[1];
        if (currentPoint[2] !== undefined) {
            tempPoint = rowNow + currentPoint[1] + currentPoint[2];
        }
        // We check if that variable is same as an obstacle
        if (obstacles.includes(tempPoint)) {
            console.log("Cannot move into obstacles")
        }
        else if (tracked.includes(tempPoint)) {
            console.log("Cannot move into tracked points")
        }
        else {
            // If it was not an obstacle then the global currentPoint is updated
            currentPoint = tempPoint;
            // At last we will update the board
            updateGameBoard();
        }
    }
    else {
        console.log("No more left actions")
    }
})