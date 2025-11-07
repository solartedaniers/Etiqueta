const button = document.getElementById("loveButton");
const message = document.getElementById("message");
const chime = document.getElementById("chimeSound");

button.addEventListener("click", () => {
  // Reproduce el sonido
  chime.currentTime = 0;
  chime.play();

  // Activa efecto de latido en el botón
  button.classList.add("pulse");
  setTimeout(() => button.classList.remove("pulse"), 600);

  // Crea las flores animadas
  createFlowers();

  // Muestra el mensaje y lo oculta después de 8s
  showMessage();
});

function createFlowers() {
  for (let i = 0; i < 25; i++) {
    const flower = document.createElement("div");
    flower.classList.add("flower");
    flower.textContent = ["🌸", "🌼", "🌷", "🌹"][Math.floor(Math.random() * 4)];
    flower.style.left = Math.random() * 100 + "vw";
    flower.style.animationDuration = 4 + Math.random() * 3 + "s";
    document.body.appendChild(flower);

    setTimeout(() => {
      flower.remove();
    }, 7000);
  }
}

function showMessage() {
  message.classList.remove("hidden");
  message.classList.add("show");

  setTimeout(() => {
    message.classList.remove("show");
    setTimeout(() => {
      message.classList.add("hidden");
    }, 1000);
  }, 8000); // desaparece tras 8 segundos
}
