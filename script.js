function createDivs(nDivs) {
    const total = nDivs * nDivs

    for (let i = 0; i < total; i++) {
        const div = document.createElement("div")
        div.classList.add("pixel")
        div.style.width = `${100 / nDivs}%`
        div.style.height = `${100 / nDivs}%`
        div.addEventListener("mouseenter", () => {
            if (currentColor) {
                div.style.backgroundColor = currentColor;
            } else {
                div.style.backgroundColor = generarColorAleatorio();
            }
        });
        container.appendChild(div)
    }
}

function clear() {
    container.innerHTML = ''
    currentColor = null
}

function generarColorAleatorio() {
    const color = "#" + Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0");
    return color;
}

function setColor(picker = generarColorAleatorio()) {
    currentColor = picker; 
}


let currentColor = null; // null = modo aleatorio


const color = document.querySelector(".color")
const colorPicker = document.getElementById("colorPicker")
color.addEventListener("click", () => {
    const picker = colorPicker.value
    setColor(picker)
    
})


const container = document.querySelector(".container")

//tamaño boton
const size = document.querySelector(".size-input")
const btn = document.querySelector(".size")
btn.addEventListener("click", () => {
    let size_grid = size.value
    clear()
    createDivs(size_grid)
})


//reinicar boton
const rest = document.querySelector(".rest")
rest.addEventListener("click", () => {
    clear()
})





