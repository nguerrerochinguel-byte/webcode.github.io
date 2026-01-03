let lluvia;

function lluviaCorazones() {
    const contenedor = document.querySelector(".lluvia-corazones");
    if (!contenedor) return;

    if (lluvia) return; // evita duplicar intervalos

    lluvia = setInterval(() => {
        const corazon = document.createElement("div");
        corazon.className = "corazon";
        corazon.innerHTML = "❤️";

        corazon.style.left = Math.random() * 100 + "%";
        corazon.style.fontSize = Math.random() * 18 + 14 + "px";
        corazon.style.animationDuration = Math.random() * 3 + 2 + "s";

        contenedor.appendChild(corazon);

        setTimeout(() => corazon.remove(), 5000);
    }, 300);
}

function detenerLluvia() {
    clearInterval(lluvia);
    lluvia = null;
}
