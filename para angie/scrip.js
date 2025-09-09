const messages = [
    "te amo muchisimo mi love❤️",
    "gracias por siempre estar a mi lado🥰",
    "eres mi persona favorita❤️",
    "tu y yo para siempree",
    "no imagino una vida sin ti🥰",
    "eres todo lo que siempre soñe❤️",
    "me haces la persona mas feliz del mundo",
    "cada dia te amo mucho mas",
    "tu eres mi todo❤️",
    "siempre te elgire a ti y nadie mas",
    "gracias por ser como eres❤️",
    "desde que tu llegaste mi vida mejoro gracias a ti",
    "mi corazon y todo es tuyo❤️"
];

function CreateTextBubble() {
    const bubble = document.createElement("div");
    bubble.className = "text-bubble";
    bubble.innerText = messages[Math.floor(Math.random ()* messages.length)];

    const left = Math.random() * 80 + 10;
    const top = Math.random() * 80+ 10;
    
    bubble.style.position = "absolute";
    bubble.style.left = left + "vw";
    bubble.style.top = top + "vh";

    const container = document.getElementById("bubbles-text");
    container.appendChild(bubble);

    setTimeout (() => {
        const rect = bubble.getBoundingClientRect();

        if (rect.right > window.innerWidth ) {
            const newleft = window.innerWidth - rect.width - 10;
            bubble.style.top = `$(newleft)px`;
        }

        if (rect.bottom > window.innerHeight) {
            const newtop = window.innerHeight - rect.height - 10;
            bubble.style.top = `$(newtop)px`;
        }

        if (rect.left < 0) {
            bubble.style.left = "10px";
        }
         if (rect.left < 0) {
            bubble.style.top = "10px";
        }
    }, 10);

    setTimeout (() => {
        bubble.remove();
    }, 8000);
}

setInterval(CreateTextBubble, 500);
