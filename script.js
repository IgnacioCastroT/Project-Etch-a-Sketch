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


const colorPicker = document.getElementById("colorPicker");
colorPicker.addEventListener("input", () => {
    setColor(colorPicker.value);
});


const container = document.querySelector(".container")

//tamaño boton
const size = document.querySelector(".size-input")
const btn = document.querySelector(".size")
const valor = document.querySelector("#valorSeleccionado")

let timeout;

size.addEventListener("input", () => {
    valor.textContent = size.value;

    clearTimeout(timeout);

    timeout = setTimeout(() => {
        clear();
        createDivs(Number(size.value));
    }, 150); // espera 150ms después de dejar de mover
});


//reinicar boton
const rest = document.querySelector(".rest")
rest.addEventListener("click", () => {
    clear()
    createDivs(Number(size.value));
})

createDivs(Number(size.value));




