const input = document.getElementById("messageInput");
const button = document.getElementById("sendButton");
const chat = document.getElementById("chat");

function sendMessage() {

    const text = input.value.trim();

    if (text === "") {
        return;
    }

    // Crear mensaje del usuario
    const userMessage = document.createElement("div");

    userMessage.className = "message user";

    userMessage.innerHTML = `
        <div class="name">TÚ</div>
        <div class="bubble">${text}</div>
    `;

    chat.appendChild(userMessage);

    // Limpiar campo
    input.value = "";

    // Bajar automáticamente
    chat.scrollTop = chat.scrollHeight;

    // Respuesta temporal de JARVEX
    setTimeout(() => {

        const jarvexMessage = document.createElement("div");

        jarvexMessage.className = "message jarvex";

        jarvexMessage.innerHTML = `
            <div class="name">JARVEX</div>
            <div class="bubble">
                Recibí tu mensaje. Todavía no estoy conectado a la IA.
            </div>
        `;

        chat.appendChild(jarvexMessage);

        chat.scrollTop = chat.scrollHeight;

    }, 500);
}


// Botón enviar
button.addEventListener("click", sendMessage);


// Enter para enviar
input.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        sendMessage();
    }

});