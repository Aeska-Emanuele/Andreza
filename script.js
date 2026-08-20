// ==========================================
// MENU MOBILE
// ==========================================

const menuIcon = document.querySelector(".menu-icon");
const menu = document.querySelector("nav ul");

if (menuIcon && menu) {

    menuIcon.addEventListener("click", function () {

        menu.classList.toggle("menu-aberto");

    });

}


// ==========================================
// ENVIO DO FORMULÁRIO VIA WHATSAPP
// ==========================================

const formAgendamento = document.querySelector("#form-agendamento");

const NUMERO_WHATSAPP = "5531996666702";

if (formAgendamento) {

    formAgendamento.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const nome = document.querySelector("#nome").value.trim();
        const whatsapp = document.querySelector("#whatsapp").value.trim();
        const procedimento = document.querySelector("#procedimento").value;
        const data = document.querySelector("#data").value;
        const horario = document.querySelector("#horario").value;

        const dataFormatada = data
            ? new Date(data + "T00:00:00").toLocaleDateString("pt-BR")
            : "";

        const mensagem =
            `Olá! Gostaria de agendar um horário no Studio Andreza Evaristo.\n\n` +
            `Nome: ${nome}\n` +
            `WhatsApp: ${whatsapp}\n` +
            `Procedimento: ${procedimento}\n` +
            `Data desejada: ${dataFormatada}\n` +
            `Horário: ${horario}`;

        const mensagemCodificada = encodeURIComponent(mensagem);

        const link =
            `https://wa.me/${NUMERO_WHATSAPP}?text=${mensagemCodificada}`;

        window.open(link, "_blank");

    });

}


// ==========================================
// ANIMAÇÃO DOS CARDS NO CELULAR
// ==========================================

function animarCards() {

    // Não aplica a animação no computador
    if (window.innerWidth > 768) {
        return;
    }

    const cards = document.querySelectorAll(
        ".card, .depoimento-card, .contato-card"
    );

    cards.forEach((card) => {

        const posicao = card.getBoundingClientRect();

        // Quando o card entra na tela
        if (
            posicao.top < window.innerHeight - 50 &&
            posicao.bottom > 50
        ) {

            card.classList.add("aparecer");

        } else {

            // Quando sai da tela, prepara para animar novamente
            card.classList.remove("aparecer");

        }

    });
}

window.addEventListener("scroll", animarCards);
window.addEventListener("load", animarCards);