
import emailjs from "@emailjs/browser";

/*-------------------Button Mensagem--------------*/
const params = new URLSearchParams(window.location.search);
const videoTitle = params.get("video");


export function createClientForm(container: HTMLElement): void {

    container.innerHTML = `
        <section class="client-form">
            <h2>Dados do Cliente</h2>

            <form id="clientForm">

                <label for="name">Nome completo</label>
                <input type="text" id="name" name="name" required>

                <label for="email">Email</label>
                <input type="email" id="email" name="email" required>

                <label for="phone">Telefone</label>
                <input type="tel" id="phone" name="phone" required>

                <label for="address">Morada</label>
                <input type="text" id="address" name="address" required>

                <label for="location">Localidade e Código Postal</label>
                <input type="text" id="location" name="location" required>

                <label for="message">Mensagem</label>
                <textarea id="message" name="message" rows="4">${videoTitle ? "Tenho interesse no vídeo: " + videoTitle + "\n\n" : ""}</textarea>

                <button type="submit" id="btnSend">Enviar</button>

                <p id="formStatus"></p>

            </form>
        </section>
    `;

    const form = document.getElementById("clientForm") as HTMLFormElement;
    const status = document.getElementById("formStatus") as HTMLElement;
    const button = document.getElementById("btnSend") as HTMLButtonElement;
    
    
    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        button.disabled = true;
        button.textContent = "A enviar...";
        status.textContent = "";

        try {

            await emailjs.sendForm(
                "service_8v2i50j",
                "template_fc5hucq",
                form,
                {
                    publicKey: "CUCUf3_5MnkrYT53a"
                }
            );

            status.textContent = "Mensagem enviada com sucesso!";
            status.style.color = "green";

            form.reset();

        } catch (error) {

            console.error("EmailJS error:", error);

            status.textContent = "Erro ao enviar. Tenta novamente.";
            status.style.color = "red";

        } finally {

            button.disabled = false;
            button.textContent = "Enviar";

        }
    });
}
