function mostrarMensaje() {
    const mensajes = [
        "¡Estás ejecutando código desde la nube! 🚀",
        "¡El futuro es serverless! ⚙️",
        "¡Tu app vive en Vercel! 🌍"
    ];
    alert(mensajes[Math.floor(Math.random() * mensajes.length)]);
}