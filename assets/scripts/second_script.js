function basicCharger(asset, maxCharge, assetCharge) {

    assetCharge = assetCharge + 1;
    if (assetCharge === (maxCharge + 1)) {
        console.log("Back to 0");
        assetCharge = 0;
        const lampFinder = `.charged.${asset}`
        const activeLamps = document.querySelectorAll(lampFinder);
        for (let i = 0; i < activeLamps.length; i++) {
            activeLamps[i].classList.remove("charged")
        }
        return 1;
    }
    else {
        const chargeFinder = `.${asset}${assetCharge}`;
        const activeLamps = document.querySelectorAll(chargeFinder);
        for (let i = 0; i < activeLamps.length; i++) {
            activeLamps[i].classList.add("charged")
        }
        return 2;
    }


}


let mineCharge = 0
let torpedoCharge = 0
let sonarCharge = 0
let droneCharge = 0
let silenceCharge = 0
let status = [];

const mineButton = document.getElementById("mine-charger");
const torpedoButton = document.getElementById("torpedo-charger");
const sonarButton = document.getElementById("sonar-charger");
const droneButton = document.getElementById("drone-charger");
const silenceButton = document.getElementById("silence-charger");

mineButton.addEventListener("click", () => {
    const weapon = "mine"
    status = basicCharger(weapon, 3, mineCharge);
    if (status === 2) {
        mineCharge = mineCharge + 1;
    }
    else if (status === 1) {
       mineCharge = 0;
    }

})

torpedoButton.addEventListener("click", () => {
    const weapon = "torpedo"
    status = basicCharger(weapon, 3, torpedoCharge);
    if (status === 2) {
        torpedoCharge = torpedoCharge + 1;
    }
    else if (status === 1) {
       torpedoCharge = 0;
    }
})

sonarButton.addEventListener("click", () => {
    const weapon = "sonar"
    status = basicCharger(weapon, 3, sonarCharge);
    if (status === 2) {
        sonarCharge = sonarCharge + 1;
    }
    else if (status === 1) {
       sonarCharge = 0;
    }
})

droneButton.addEventListener("click", () => {
    const weapon = "drone"
    status = basicCharger(weapon, 4, droneCharge);
    if (status === 2) {
        droneCharge = droneCharge + 1;
    }
    else if (status === 1) {
       droneCharge = 0;
    }
})

silenceButton.addEventListener("click", () => {
    const weapon = "silence"
    status = basicCharger(weapon, 6, silenceCharge);
    if (status === 2) {
        silenceCharge = silenceCharge + 1;
    }
    else if (status === 1) {
       silenceCharge = 0;
    }
})