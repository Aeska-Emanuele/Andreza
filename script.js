// Envio do formulário de agendamento via WhatsApp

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

        const link = `https://wa.me/${NUMERO_WHATSAPP}?text=${mensagemCodificada}`;

        window.open(link, "_blank");

    });
}