// console.log("hello ");
const gridContainer = document.getElementsByClassName("grid-container")[0];
const boxes = document.getElementsByClassName("grid-boxes");
const mode = document.querySelector('input[name="mode"]:checked').value;
const resetBoard = document.querySelector(".reset-btn");
// console.log(resetBoard);
// console.log(mode);
const colors = ["violet", "indigo", "blue", "green", "orange", "red", "yellow"];

let createGridBoxes = (boxCount) => {
    const gridContainer = document.getElementsByClassName("grid-container")[0];
    gridContainer.innerHTML = "";
    for (let i = 0; i < boxCount; i++) {
        let gridBoxesContainer = document.createElement("div");
        gridBoxesContainer.classList.add("grid-boxes-container");
        for (let j = 0; j < boxCount; j++) {
            let box = document.createElement("div");
            box.classList.add("grid-boxes");
            // box.style.backgroundColor = "black";
            // box.style.opacity = "0";
            gridBoxesContainer.appendChild(box);
        }
        gridContainer.appendChild(gridBoxesContainer);
    }
};

createGridBoxes(16);

const submitButton = document.getElementsByClassName("submit")[0];
submitButton.addEventListener("click", (e) => {
    let value = document.getElementsByClassName("box-value")[0].value;
    if (value < 0 || value > 100) {
        alert("Please enter value from 1-100");
        return;
    }
    createGridBoxes(value);
    const mode = document.querySelector('input[name="mode"]:checked').value;
    console.log(mode);
    if (mode == "v") {
        removeEventListener("click", gridContainer);
        gridContainer.addEventListener("mouseover", (e) => {
            if (!e.target.classList.contains("grid-boxes")) return;
            e.target.style.backgroundColor = "black";
        });
    } else if (mode == "r") {
        removeEventListener("click", gridContainer);
        gridContainer.addEventListener("mouseover", (e) => {
            if (!e.target.classList.contains("grid-boxes")) return;
            if (!e.target.dataset.colored) {
                e.target.dataset.colored = "true";
                const color = Math.floor(Math.random() * colors.length);
                console.log(colors[color]);
                e.target.style.backgroundColor = colors[color];
            }
        });
    } else {
        removeEventListener("click", gridContainer);
        gridContainer.addEventListener("mouseover", (e) => {
            if (!e.target.classList.contains("grid-boxes")) return;
            let alpha = parseFloat(e.target.dataset.alpha) || 0;
            alpha = Math.min(alpha + 0.3, 1);
            e.target.dataset.alpha = alpha;
            e.target.style.backgroundColor = `rgba(0, 0, 0, ${alpha})`;
        });
    }
});

resetBoard.addEventListener("click", (e) => {
    console.log("rese clicked");
    createGridBoxes(16);
});
